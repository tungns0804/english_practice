import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';

import type { ClassLesson, ClassTerm } from '../../core/english-class/class.model';
import { LanguageStore } from '../../core/i18n/language-store';
import { SpeakButton } from '../../shared/speak-button';

/** So khớp tìm kiếm: bỏ dấu tiếng Việt để gõ "khung gio vang" vẫn ra. */
function fold(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd');
}

/**
 * Tab Từ vựng: phrasal verbs, collocations, idioms, tính từ khen/chê và bảng
 * nâng cấp câu.
 *
 * "Che nghĩa" biến bảng thành thẻ ghi nhớ: nghĩa bị làm mờ, bấm từng ô để lật.
 * Bảng nâng cấp câu cũng che sẵn câu band 6.5+ để người học tự nghĩ trước.
 */
@Component({
  selector: 'app-class-vocab',
  imports: [SpeakButton],
  templateUrl: './class-vocab.html',
  styleUrl: './class-vocab.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassVocab {
  private readonly lang = inject(LanguageStore);
  protected readonly t = this.lang.t.bind(this.lang);

  readonly lesson = input.required<ClassLesson>();

  protected readonly query = signal('');
  protected readonly hideMeaning = signal(false);
  /** Ô nghĩa đã lật khi đang che nghĩa. */
  protected readonly revealed = signal<ReadonlySet<string>>(new Set());
  /** Câu nâng cấp đã mở. */
  protected readonly shownUpgrades = signal<ReadonlySet<number>>(new Set());

  protected readonly sections = computed(() => {
    const q = fold(this.query().trim());
    return this.lesson()
      .vocab.map((section) => ({
        ...section,
        terms: q ? section.terms.filter((term) => this.matches(term, q)) : section.terms,
      }))
      .filter((section) => section.terms.length > 0);
  });

  protected readonly adjectives = computed(() => {
    const q = fold(this.query().trim());
    const { praise, criticism } = this.lesson().adjectives;
    return {
      praise: q ? praise.filter((term) => this.matches(term, q)) : praise,
      criticism: q ? criticism.filter((term) => this.matches(term, q)) : criticism,
    };
  });

  protected readonly isEmpty = computed(
    () =>
      this.sections().length === 0 &&
      this.adjectives().praise.length === 0 &&
      this.adjectives().criticism.length === 0,
  );

  protected toggleHide(): void {
    this.hideMeaning.update((v) => !v);
    this.revealed.set(new Set());
  }

  protected isHidden(id: string): boolean {
    return this.hideMeaning() && !this.revealed().has(id);
  }

  protected reveal(id: string): void {
    if (!this.hideMeaning()) return;
    this.revealed.update((set) => new Set(set).add(id));
  }

  protected toggleUpgrade(index: number): void {
    this.shownUpgrades.update((set) => {
      const next = new Set(set);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  private matches(term: ClassTerm, q: string): boolean {
    return fold(`${term.term} ${term.meaning} ${term.example ?? ''}`).includes(q);
  }
}
