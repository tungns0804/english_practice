import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DAILY_PRACTICES } from '../../core/daily/daily-practices';
import { DailyStore } from '../../core/daily/daily-store';
import { LanguageStore } from '../../core/i18n/language-store';
import { formatDay } from './format-day';

/** Danh sách các ngày Daily Practice, ngày mới nhất đứng đầu. */
@Component({
  selector: 'app-daily-list',
  imports: [RouterLink],
  templateUrl: './daily-list.html',
  styleUrl: './daily-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DailyList {
  private readonly lang = inject(LanguageStore);
  protected readonly store = inject(DailyStore);
  protected readonly t = this.lang.t.bind(this.lang);
  protected readonly days = DAILY_PRACTICES;
  protected readonly formatDay = formatDay;
  /** Trang luyện dịch trên claude.ai (mã nguồn: artifacts/luyen-dich/index.html). */
  protected readonly translateUrl = 'https://claude.ai/artifact/CDWpa3A4HjLJ7u1CySf4r5';
}
