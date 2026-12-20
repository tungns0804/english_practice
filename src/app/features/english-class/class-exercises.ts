import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';

import { ClassStore } from '../../core/english-class/class-store';
import { type ClassLesson, normalizeAnswer } from '../../core/english-class/class.model';
import { LanguageStore } from '../../core/i18n/language-store';
import { SpeakButton } from '../../shared/speak-button';
import { ClassRecorder } from './class-recorder';

/**
 * Tab Bài tập. Mọi chữ người học gõ/chọn được lưu ngay, nên làm dở rồi đóng tab
 * thì lần sau mở lại vẫn còn.
 *
 * Phần A và B chấm khi bấm "Kiểm tra" chứ không chấm theo từng phím gõ: đáp án
 * hiện ra sớm quá thì người học không còn phải nhớ lại nữa.
 */
@Component({
  selector: 'app-class-exercises',
  imports: [SpeakButton, ClassRecorder],
  templateUrl: './class-exercises.html',
  styleUrl: './class-exercises.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassExercises {
  private readonly lang = inject(LanguageStore);
  private readonly store = inject(ClassStore);
  protected readonly t = this.lang.t.bind(this.lang);

  readonly lesson = input.required<ClassLesson>();

  protected readonly ex = computed(() => this.lesson().exercises);
  protected readonly saved = computed(() => this.store.of(this.lesson().id));

  /**
   * Từ trong ngân hàng đã được gõ vào ô nào chưa (dạng gốc hay dạng đã chia đều
   * tính), để gạch đi cho dễ thấy còn lại từ nào. Không quan tâm gõ đúng ô hay
   * không — chuyện đó để nút Kiểm tra nói.
   */
  protected readonly usedBank = computed(() => {
    const typed = new Set(Object.values(this.saved().fill).map((v) => normalizeAnswer(v ?? '')));
    return new Set(
      this.ex()
        .fill.items.filter(
          (item) => typed.has(normalizeAnswer(item.base)) || typed.has(normalizeAnswer(item.answer)),
        )
        .map((item) => item.base),
    );
  });

  protected readonly fillResults = computed(() =>
    this.ex().fill.items.map(
      (item, i) => normalizeAnswer(this.saved().fill[i] ?? '') === normalizeAnswer(item.answer),
    ),
  );
  protected readonly fillScore = computed(() => this.fillResults().filter(Boolean).length);

  protected readonly matchResults = computed(() =>
    this.ex().match.items.map((item, i) => this.saved().match[i] === item.answer),
  );
  protected readonly matchScore = computed(() => this.matchResults().filter(Boolean).length);
  protected readonly matchComplete = computed(
    () => this.ex().match.items.every((_, i) => !!this.saved().match[i]),
  );

  protected readonly checklistDone = computed(() => this.saved().checklist.length);

  /** Khung gợi ý cho phần luyện nói, theo phần thi. */
  protected readonly frameworkFor = computed(() => {
    const [part1, part3] = this.lesson().frameworks;
    return { 1: part1, 3: part3 } as const;
  });

  protected optionText(id: string): string {
    return this.ex().match.options.find((o) => o.id === id)?.text ?? '';
  }

  protected setFill(index: number, value: string): void {
    this.store.setFill(this.lesson().id, index, value);
  }

  protected checkFill(): void {
    this.store.setFillChecked(this.lesson().id, true);
  }

  protected resetFill(): void {
    this.store.resetFill(this.lesson().id);
  }

  protected setMatch(index: number, value: string): void {
    this.store.setMatch(this.lesson().id, index, value);
  }

  protected checkMatch(): void {
    this.store.setMatchChecked(this.lesson().id, true);
  }

  protected resetMatch(): void {
    this.store.resetMatch(this.lesson().id);
  }

  protected setRewrite(index: number, value: string): void {
    this.store.setRewrite(this.lesson().id, index, value);
  }

  protected toggleChecklist(index: number): void {
    this.store.toggleChecklist(this.lesson().id, index);
  }
}
