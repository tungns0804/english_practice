import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';

import { DailyStore } from '../../core/daily/daily-store';
import type { DailyDrillItem } from '../../core/daily/daily.model';
import { LanguageStore } from '../../core/i18n/language-store';
import { Icon } from '../../shared/icon';
import { SpeakButton } from '../../shared/speak-button';

/**
 * Danh sách từ của một ngày dạng thẻ: từ, nút nghe, phiên âm, nghĩa. Dùng chung cho
 * cụm hữu ích (tab Nói) và từ bổ sung (tab Từ mới).
 *
 * Nút "Đã nhớ" ghi vào cùng chỗ với phần Luyện từ, nên đánh dấu ở đâu cũng như nhau.
 */
@Component({
  selector: 'app-daily-terms',
  imports: [Icon, SpeakButton],
  templateUrl: './daily-terms.html',
  styleUrl: './daily-terms.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DailyTerms {
  private readonly lang = inject(LanguageStore);
  private readonly store = inject(DailyStore);
  protected readonly t = this.lang.t.bind(this.lang);

  readonly heading = input.required<string>();
  readonly dayId = input.required<string>();
  readonly items = input.required<readonly DailyDrillItem[]>();

  protected readonly hideMeaning = signal(false);
  protected readonly revealed = signal<ReadonlySet<string>>(new Set());

  protected readonly known = computed(() => new Set(this.store.of(this.dayId()).known));
  protected readonly knownCount = computed(() => this.items().filter((i) => this.known().has(i.id)).length);

  protected toggleHide(): void {
    this.hideMeaning.update((v) => !v);
    this.revealed.set(new Set());
  }

  protected isHidden(id: string): boolean {
    return this.hideMeaning() && !this.revealed().has(id);
  }

  protected reveal(id: string): void {
    this.revealed.update((set) => new Set(set).add(id));
  }

  protected toggleKnown(id: string): void {
    this.store.markWord(this.dayId(), id, !this.known().has(id));
  }
}
