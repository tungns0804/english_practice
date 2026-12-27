import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { DailyStore } from '../../core/daily/daily-store';
import type { DailyDrillItem } from '../../core/daily/daily.model';
import { normalizeAnswer } from '../../core/english-class/class.model';
import { LanguageStore } from '../../core/i18n/language-store';
import { pickRandom, shuffle } from '../../core/utils/random';
import { SpeakButton } from '../../shared/speak-button';

type Mode = 'card' | 'quiz' | 'type';
type Pool = 'all' | 'speaking' | 'extra' | 'unknown';
type Phase = 'setup' | 'run' | 'end';

/**
 * Luyện từ mới của một ngày: thẻ lật, trắc nghiệm chọn nghĩa, hoặc gõ lại từ từ nghĩa.
 *
 * Mỗi câu chấm xong ghi ngay vào `known` của ngày đó: nhớ thì thêm, quên thì bỏ ra.
 * Nhờ vậy lần sau chọn "Từ chưa nhớ" là chỉ luyện đúng phần còn yếu.
 */
@Component({
  selector: 'app-daily-drill',
  imports: [SpeakButton],
  templateUrl: './daily-drill.html',
  styleUrl: './daily-drill.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown)': 'onKey($event)' },
})
export class DailyDrill {
  private readonly lang = inject(LanguageStore);
  private readonly store = inject(DailyStore);
  protected readonly t = this.lang.t.bind(this.lang);

  readonly dayId = input.required<string>();
  readonly items = input.required<readonly DailyDrillItem[]>();

  protected readonly mode = signal<Mode>('card');
  protected readonly pool = signal<Pool>('all');
  protected readonly phase = signal<Phase>('setup');

  protected readonly queue = signal<readonly DailyDrillItem[]>([]);
  protected readonly index = signal(0);
  protected readonly wrong = signal<readonly DailyDrillItem[]>([]);
  protected readonly correctCount = signal(0);

  /** Trạng thái của câu đang làm. */
  protected readonly flipped = signal(false);
  protected readonly options = signal<readonly string[]>([]);
  protected readonly picked = signal<string | null>(null);
  protected readonly typed = signal('');
  protected readonly checked = signal(false);
  protected readonly lastRight = signal(false);

  protected readonly known = computed(() => new Set(this.store.of(this.dayId()).known));
  protected readonly current = computed(() => this.queue()[this.index()]);
  /** Từ đang làm, bọc trong mảng để `@for` dựng lại thẻ mỗi từ: hiệu ứng vào chạy lại. */
  protected readonly currentList = computed(() => {
    const item = this.current();
    return item ? [item] : [];
  });

  private readonly typeInput = viewChild<ElementRef<HTMLInputElement>>('typeInput');

  constructor() {
    // Mỗi từ là một ô nhập mới: đưa con trỏ vào luôn để gõ liền tay.
    effect(() => this.typeInput()?.nativeElement.focus());
  }

  protected readonly pools = computed(() => {
    const all = this.items();
    const known = this.known();
    return [
      { id: 'all' as const, key: 'daily.drill.poolAll' as const, count: all.length },
      {
        id: 'speaking' as const,
        key: 'daily.drill.poolSpeaking' as const,
        count: all.filter((i) => i.source === 'speaking').length,
      },
      {
        id: 'extra' as const,
        key: 'daily.drill.poolExtra' as const,
        count: all.filter((i) => i.source === 'extra').length,
      },
      {
        id: 'unknown' as const,
        key: 'daily.drill.poolUnknown' as const,
        count: all.filter((i) => !known.has(i.id)).length,
      },
    ].filter((p) => p.id === 'all' || p.id === 'unknown' || p.count > 0);
  });

  protected readonly poolItems = computed(() => {
    const pool = this.pool();
    const known = this.known();
    return this.items().filter((item) =>
      pool === 'all' ? true : pool === 'unknown' ? !known.has(item.id) : item.source === pool,
    );
  });

  protected start(): void {
    this.begin(this.poolItems());
  }

  protected retryWrong(): void {
    this.begin(this.wrong());
  }

  protected backToSetup(): void {
    this.phase.set('setup');
  }

  private begin(items: readonly DailyDrillItem[]): void {
    if (items.length === 0) return;
    this.queue.set(shuffle(items));
    this.wrong.set([]);
    this.correctCount.set(0);
    this.phase.set('run');
    this.load(0);
  }

  private load(index: number): void {
    this.index.set(index);
    this.flipped.set(false);
    this.picked.set(null);
    this.typed.set('');
    this.checked.set(false);
    const item = this.queue()[index];
    if (item && this.mode() === 'quiz') {
      const others = this.items()
        .map((i) => i.meaning)
        .filter((m) => m !== item.meaning);
      this.options.set(shuffle([item.meaning, ...pickRandom(others, 3)]));
    }
  }

  /** Ghi kết quả một câu (chỉ một lần cho mỗi câu). */
  private record(item: DailyDrillItem, right: boolean): void {
    this.lastRight.set(right);
    this.store.markWord(this.dayId(), item.id, right);
    if (right) this.correctCount.update((n) => n + 1);
    else this.wrong.update((list) => [...list, item]);
  }

  protected flip(): void {
    this.flipped.update((v) => !v);
  }

  /** Thẻ lật: tự đánh giá rồi sang câu kế. */
  protected rate(right: boolean): void {
    const item = this.current();
    if (!item) return;
    this.record(item, right);
    this.next();
  }

  protected pick(option: string): void {
    const item = this.current();
    if (!item || this.picked() !== null) return;
    this.picked.set(option);
    this.record(item, option === item.meaning);
  }

  protected check(): void {
    const item = this.current();
    if (!item || this.checked()) return;
    this.checked.set(true);
    this.record(item, normalizeAnswer(this.typed()) === normalizeAnswer(item.term));
  }

  protected next(): void {
    const nextIndex = this.index() + 1;
    if (nextIndex >= this.queue().length) this.phase.set('end');
    else this.load(nextIndex);
  }

  /** Phím tắt khi đang luyện: Space lật thẻ, Enter sang câu kế, 1–4 chọn đáp án. */
  protected onKey(event: KeyboardEvent): void {
    if (this.phase() !== 'run' || event.ctrlKey || event.metaKey || event.altKey) return;
    const target = event.target as HTMLElement | null;
    if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
    // Nút đang focus tự xử lý Space/Enter; các phím khác vẫn là phím tắt.
    if (target?.closest('button, a') && (event.key === ' ' || event.key === 'Enter')) return;
    const item = this.current();
    if (!item) return;
    const mode = this.mode();
    if (mode === 'card') {
      if (event.key === ' ') this.flip();
      else if (this.flipped() && event.key === 'ArrowRight') this.rate(true);
      else if (this.flipped() && event.key === 'ArrowLeft') this.rate(false);
      else return;
    } else if (mode === 'quiz') {
      const n = Number(event.key);
      if (this.picked() === null && n >= 1 && n <= this.options().length) this.pick(this.options()[n - 1]);
      else if (this.picked() !== null && event.key === 'Enter') this.next();
      else return;
    } else return;
    event.preventDefault();
  }

  protected resetKnown(): void {
    this.store.resetWords(this.dayId());
  }
}
