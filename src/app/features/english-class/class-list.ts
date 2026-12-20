import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { CLASS_LESSONS } from '../../core/english-class/class-lessons';
import { ClassStore } from '../../core/english-class/class-store';
import { LanguageStore } from '../../core/i18n/language-store';
import { T } from '../../core/i18n/t';

/** Danh sách các bài đã học trên lớp, bài mới nhất đứng đầu. */
@Component({
  selector: 'app-class-list',
  imports: [RouterLink, T],
  templateUrl: './class-list.html',
  styleUrl: './class-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ClassList {
  private readonly lang = inject(LanguageStore);
  protected readonly store = inject(ClassStore);
  protected readonly t = this.lang.t.bind(this.lang);
  protected readonly lessons = CLASS_LESSONS;

  protected formatDate(iso: string): string {
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }
}
