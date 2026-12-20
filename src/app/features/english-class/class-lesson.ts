import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { findClassLesson } from '../../core/english-class/class-lessons';
import { ClassStore } from '../../core/english-class/class-store';
import { termIndex } from '../../core/english-class/class.model';
import { LanguageStore } from '../../core/i18n/language-store';
import type { MessageKey } from '../../core/i18n/messages';
import { ClassExercises } from './class-exercises';
import { ClassSampleCard, type SampleMode } from './class-sample';
import { ClassVocab } from './class-vocab';

type Tab = 'samples' | 'framework' | 'grammar' | 'vocab' | 'exercises';

const TABS: readonly { id: Tab; key: MessageKey; icon: string }[] = [
  { id: 'samples', key: 'class.tab.samples', icon: '🎙️' },
  { id: 'framework', key: 'class.tab.framework', icon: '🧩' },
  { id: 'grammar', key: 'class.tab.grammar', icon: '📐' },
  { id: 'vocab', key: 'class.tab.vocab', icon: '📚' },
  { id: 'exercises', key: 'class.tab.exercises', icon: '✍️' },
];

/**
 * Một bài học trên lớp, chia năm tab theo đúng các phần của tài liệu.
 *
 * Tab đang mở nằm trên URL (`?tab=vocab`) để tải lại trang hay gửi đường dẫn vẫn
 * mở đúng chỗ. Đổi tab thì THAY mục lịch sử chứ không thêm: bấm Back là về danh
 * sách bài, không phải lùi qua từng tab đã bấm.
 */
@Component({
  selector: 'app-class-lesson',
  imports: [RouterLink, ClassSampleCard, ClassVocab, ClassExercises],
  templateUrl: './class-lesson.html',
  styleUrl: './class-lesson.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassLessonPage {
  private readonly lang = inject(LanguageStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly store = inject(ClassStore);
  protected readonly t = this.lang.t.bind(this.lang);

  protected readonly tabs = TABS;

  private readonly id = toSignal(this.route.paramMap.pipe(map((p) => p.get('id'))));
  private readonly tabParam = toSignal(this.route.queryParamMap.pipe(map((p) => p.get('tab'))));

  protected readonly lesson = computed(() => findClassLesson(this.id()));
  protected readonly terms = computed(() => {
    const lesson = this.lesson();
    return lesson ? termIndex(lesson) : new Map();
  });
  protected readonly tab = computed<Tab>(() => {
    const value = this.tabParam();
    return TABS.some((t) => t.id === value) ? (value as Tab) : 'samples';
  });

  protected readonly mode = signal<SampleMode>('read');
  protected readonly showSteps = signal(false);

  protected readonly practiced = computed(() => {
    const lesson = this.lesson();
    return lesson ? this.store.of(lesson.id).practiced : [];
  });

  protected go(tab: Tab): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: tab === 'samples' ? null : tab },
      replaceUrl: true,
    });
    window.scrollTo({ top: 0 });
  }

  protected togglePracticed(sampleId: string): void {
    const lesson = this.lesson();
    if (lesson) this.store.togglePracticed(lesson.id, sampleId);
  }

  protected formatDate(iso: string): string {
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }
}
