import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';

import { LanguageStore } from '../../core/i18n/language-store';
import { Icon } from '../../shared/icon';

type RecState = 'idle' | 'recording' | 'done';

const canRecord =
  typeof window !== 'undefined' &&
  typeof MediaRecorder !== 'undefined' &&
  !!navigator.mediaDevices?.getUserMedia;

/**
 * Ghi âm + bấm giờ cho lượt "đọc to, tự ghi âm".
 *
 * Thanh thời gian tô sẵn vùng độ dài nên nói (Part 1: 20–30 giây, Part 3: 45–60
 * giây) để người học thấy ngay mình nói đủ chưa. Bản ghi chỉ nằm trong bộ nhớ
 * của tab — không tải lên đâu cả, đóng trang là mất.
 *
 * Máy không có micro hoặc người dùng chặn quyền micro thì vẫn bấm giờ được.
 */
@Component({
  selector: 'app-class-recorder',
  imports: [Icon],
  template: `
    <div class="rec" [attr.data-state]="state()">
      <div class="rec-row">
        @if (state() === 'recording') {
          <button type="button" class="btn btn-danger btn-sm rec-btn" (click)="stop()">
            <span class="rec-dot" aria-hidden="true"></span>{{ t('class.rec.stop') }}
          </button>
        } @else {
          <button type="button" class="btn btn-sm rec-btn" (click)="start()">
            <app-icon [name]="micOk() ? 'mic' : 'clock'" />
            {{ state() === 'done' ? t('class.rec.again') : micOk() ? t('class.rec.start') : t('class.rec.timerOnly') }}
          </button>
        }

        <div class="rec-track" aria-hidden="true">
          <span class="rec-zone" [style.left.%]="zoneLeft()" [style.width.%]="zoneWidth()"></span>
          <span class="rec-fill" [attr.data-verdict]="verdict()" [style.width.%]="fillWidth()"></span>
        </div>
        <span class="rec-time tnum" role="timer">{{ clock() }}</span>
      </div>

      <p class="rec-note small">
        @if (state() === 'done') {
          <span class="rec-verdict" [attr.data-verdict]="verdict()">{{ t(verdictKey()) }}</span>
        } @else {
          <span class="faint">{{ t('class.sample.target', { min: target()[0], max: target()[1] }) }}</span>
        }
        @if (denied()) {
          <span class="faint"> · {{ t('class.rec.denied') }}</span>
        }
      </p>

      @if (audioUrl(); as url) {
        <audio class="rec-audio" controls [src]="url"></audio>
      }
    </div>
  `,
  styles: `
    .rec {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .rec-row {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .rec-btn {
      flex-shrink: 0;
      min-width: 7.5rem;
    }

    .rec-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: currentColor;
      animation: rec-pulse 1s ease-in-out infinite;
    }

    @keyframes rec-pulse {
      50% {
        opacity: 0.25;
      }
    }

    .rec-track {
      position: relative;
      flex: 1;
      height: 8px;
      border-radius: var(--radius-pill);
      background: var(--bg-inset);
      overflow: hidden;
    }

    .rec-zone {
      position: absolute;
      inset-block: 0;
      background: color-mix(in srgb, var(--success) 28%, transparent);
    }

    .rec-fill {
      position: absolute;
      inset-block: 0;
      left: 0;
      border-radius: inherit;
      background: var(--brand);
      transition: width 0.2s linear;
    }

    .rec-fill[data-verdict='good'] {
      background: var(--success);
    }

    .rec-fill[data-verdict='long'] {
      background: var(--warning);
    }

    .rec-time {
      min-width: 3.2rem;
      font-weight: 650;
      text-align: right;
    }

    .rec-note {
      margin: 0;
    }

    .rec-verdict {
      font-weight: 650;
    }

    .rec-verdict[data-verdict='short'] {
      color: var(--brand);
    }

    .rec-verdict[data-verdict='good'] {
      color: var(--success);
    }

    .rec-verdict[data-verdict='long'] {
      color: var(--warning);
    }

    .rec-audio {
      width: 100%;
      height: 36px;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassRecorder {
  private readonly lang = inject(LanguageStore);
  protected readonly t = this.lang.t.bind(this.lang);

  /** Độ dài nên nói, tính bằng giây. */
  readonly target = input.required<readonly [number, number]>();

  protected readonly state = signal<RecState>('idle');
  protected readonly elapsed = signal(0);
  protected readonly audioUrl = signal<string | null>(null);
  protected readonly denied = signal(false);
  protected readonly micOk = computed(() => canRecord && !this.denied());

  /** Thang của thanh thời gian: dài hơn mức tối đa một chút để thấy "quá giờ". */
  private readonly scale = computed(() => this.target()[1] * 1.4);
  protected readonly zoneLeft = computed(() => (this.target()[0] / this.scale()) * 100);
  protected readonly zoneWidth = computed(
    () => ((this.target()[1] - this.target()[0]) / this.scale()) * 100,
  );
  protected readonly fillWidth = computed(() => Math.min(100, (this.elapsed() / this.scale()) * 100));

  protected readonly verdict = computed(() => {
    const [min, max] = this.target();
    const s = this.elapsed();
    if (s < min) return 'short';
    return s > max ? 'long' : 'good';
  });

  protected readonly verdictKey = computed(() =>
    this.verdict() === 'short'
      ? 'class.rec.short'
      : this.verdict() === 'long'
        ? 'class.rec.long'
        : 'class.rec.good',
  );

  protected readonly clock = computed(() => {
    const total = Math.floor(this.elapsed());
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
  });

  private recorder: MediaRecorder | null = null;
  private stream: MediaStream | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private startedAt = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.clearTimer();
      this.releaseStream();
      this.revoke();
    });
  }

  protected async start(): Promise<void> {
    this.revoke();
    this.elapsed.set(0);

    if (this.micOk()) {
      try {
        this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks: Blob[] = [];
        const recorder = new MediaRecorder(this.stream);
        recorder.ondataavailable = (event) => chunks.push(event.data);
        recorder.onstop = () => {
          this.releaseStream();
          if (chunks.length) {
            const blob = new Blob(chunks, { type: recorder.mimeType || 'audio/webm' });
            this.audioUrl.set(URL.createObjectURL(blob));
          }
        };
        recorder.start();
        this.recorder = recorder;
      } catch {
        // Người dùng chặn micro: vẫn bấm giờ, chỉ không có bản ghi để nghe lại.
        this.denied.set(true);
        this.releaseStream();
      }
    }

    this.startedAt = performance.now();
    this.state.set('recording');
    this.timer = setInterval(() => this.tick(), 200);
  }

  protected stop(): void {
    this.tick();
    this.clearTimer();
    if (this.recorder && this.recorder.state !== 'inactive') this.recorder.stop();
    this.recorder = null;
    this.state.set('done');
  }

  private tick(): void {
    this.elapsed.set((performance.now() - this.startedAt) / 1000);
  }

  private clearTimer(): void {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
  }

  private releaseStream(): void {
    this.stream?.getTracks().forEach((track) => track.stop());
    this.stream = null;
  }

  private revoke(): void {
    const url = this.audioUrl();
    if (url) URL.revokeObjectURL(url);
    this.audioUrl.set(null);
  }
}
