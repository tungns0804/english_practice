import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import {
  type ClassSample,
  type ClassTerm,
  parseMarked,
  plainText,
} from '../../core/english-class/class.model';
import { LanguageStore } from '../../core/i18n/language-store';
import { Icon } from '../../shared/icon';
import { SpeakButton } from '../../shared/speak-button';
import { ClassRecorder } from './class-recorder';

export type SampleMode = 'read' | 'speak';

const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

/**
 * Một câu hỏi kèm bài mẫu.
 *
 * Hai chế độ, ứng với các lượt học của tài liệu:
 *  - Đọc: bài mẫu đầy đủ, cụm nâng cao tô màu, bấm vào là hiện nghĩa ngay dưới
 *    đoạn văn (không dùng tooltip: trên điện thoại không có hover).
 *  - Tự nói: bài mẫu bị che, chỉ còn dàn ý từng bước và các cụm nên dùng.
 *
 * Ở cả hai chế độ đều có bộ ghi âm, vì lượt 2 và lượt 3 đều cần nói thành tiếng.
 */
@Component({
  selector: 'app-class-sample',
  imports: [NgTemplateOutlet, Icon, SpeakButton, ClassRecorder],
  templateUrl: './class-sample.html',
  styleUrl: './class-sample.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassSampleCard {
  private readonly lang = inject(LanguageStore);
  protected readonly t = this.lang.t.bind(this.lang);

  readonly sample = input.required<ClassSample>();
  readonly terms = input.required<ReadonlyMap<string, ClassTerm>>();
  readonly mode = input<SampleMode>('read');
  readonly showSteps = input(false);
  readonly done = input(false);
  readonly toggleDone = output<void>();

  protected readonly canSpeak = canSpeak;
  protected readonly selected = signal<string | null>(null);
  protected readonly speaking = signal(false);

  /** Đoạn văn → bước → các mảnh chữ, tách sẵn một lần. */
  protected readonly paragraphs = computed(() =>
    this.sample().paragraphs.map((para) =>
      para.map((step) => ({ step: step.step, segments: parseMarked(step.text) })),
    ),
  );

  /** Các cụm nâng cao của từng bước, để gợi ý ở chế độ tự nói. */
  protected readonly stepPhrases = computed(() => {
    const out = new Map<number, string[]>();
    for (const para of this.sample().paragraphs) {
      for (const step of para) {
        const phrases = parseMarked(step.text)
          .filter((seg) => seg.termId)
          .map((seg) => seg.text);
        out.set(step.step, [...(out.get(step.step) ?? []), ...phrases]);
      }
    }
    return out;
  });

  protected readonly selectedTerm = computed(() => {
    const id = this.selected();
    return id ? (this.terms().get(id) ?? null) : null;
  });

  protected readonly fullText = computed(() =>
    this.sample()
      .paragraphs.flat()
      .map((step) => plainText(step.text))
      .join(' '),
  );

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.speaking()) window.speechSynthesis.cancel();
    });
  }

  protected labelOf(step: number): string {
    return this.sample().outline[step - 1]?.label ?? String(step);
  }

  protected select(termId: string | undefined): void {
    if (!termId) return;
    this.selected.update((current) => (current === termId ? null : termId));
  }

  /** Đọc cả bài mẫu; bấm lần nữa thì dừng. */
  protected toggleListen(): void {
    const synth = window.speechSynthesis;
    if (this.speaking()) {
      synth.cancel();
      this.speaking.set(false);
      return;
    }
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(this.fullText());
    utterance.lang = 'en-US';
    utterance.rate = 0.9;
    const voice =
      synth.getVoices().find((v) => v.lang === 'en-US') ??
      synth.getVoices().find((v) => v.lang.startsWith('en'));
    if (voice) utterance.voice = voice;
    utterance.onend = utterance.onerror = () => this.speaking.set(false);
    this.speaking.set(true);
    synth.speak(utterance);
  }
}
