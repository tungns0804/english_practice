import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { findDaily } from '../../core/daily/daily-practices';
import { DailyStore } from '../../core/daily/daily-store';
import { drillItems } from '../../core/daily/daily.model';
import { LanguageStore } from '../../core/i18n/language-store';
import type { MessageKey } from '../../core/i18n/messages';
import { SpeakButton } from '../../shared/speak-button';
import { DailyDrill } from './daily-drill';
import { DailyTerms } from './daily-terms';
import { formatDay } from './format-day';

type Tab = 'listening' | 'speaking' | 'vocab' | 'drill';

const TABS: readonly { id: Tab; key: MessageKey; icon: string }[] = [
  { id: 'listening', key: 'daily.tab.listening', icon: '🎧' },
  { id: 'speaking', key: 'daily.tab.speaking', icon: '🗣️' },
  { id: 'vocab', key: 'daily.tab.vocab', icon: '📚' },
  { id: 'drill', key: 'daily.tab.drill', icon: '🧠' },
];

/** Một ngày Daily Practice: Nghe, Nói, Từ mới và Luyện từ. Tab nằm trên URL (`?tab=`). */
@Component({
  selector: 'app-daily-day',
  imports: [RouterLink, SpeakButton, DailyDrill, DailyTerms],
  templateUrl: './daily-day.html',
  styleUrl: './daily-day.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DailyDayPage {
  private readonly lang = inject(LanguageStore);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly store = inject(DailyStore);
  protected readonly t = this.lang.t.bind(this.lang);
  protected readonly formatDay = formatDay;

  private readonly id = toSignal(this.route.paramMap.pipe(map((p) => p.get('id'))));
  private readonly tabParam = toSignal(this.route.queryParamMap.pipe(map((p) => p.get('tab'))));

  protected readonly day = computed(() => findDaily(this.id()));
  protected readonly state = computed(() => {
    const day = this.day();
    return day ? this.store.of(day.id) : null;
  });
  protected readonly items = computed(() => {
    const day = this.day();
    return day ? drillItems(day) : [];
  });
  protected readonly phrases = computed(() => this.items().filter((i) => i.source === 'speaking'));
  protected readonly words = computed(() => this.items().filter((i) => i.source === 'extra'));
  /** Chỉ hiện tab có nội dung: ngày không có phần Nghe thì mở thẳng tab Nói. */
  protected readonly tabs = computed(() =>
    TABS.filter((tab) => {
      if (tab.id === 'listening') return !!this.day()?.listening;
      if (tab.id === 'vocab') return this.words().length > 0;
      return true;
    }),
  );
  protected readonly tab = computed<Tab>(() => {
    const value = this.tabParam();
    const tabs = this.tabs();
    return (tabs.find((t) => t.id === value) ?? tabs[0]).id;
  });

  /** Đáp án nghe đã mở. */
  protected readonly shown = signal<ReadonlySet<number>>(new Set());

  protected go(tab: Tab): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab: tab === this.tabs()[0].id ? null : tab },
      replaceUrl: true,
    });
    window.scrollTo({ top: 0 });
  }

  protected toggleAnswer(index: number): void {
    this.shown.update((set) => {
      const next = new Set(set);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  protected setListeningDone(event: Event): void {
    const day = this.day();
    if (day) this.store.setListeningDone(day.id, (event.target as HTMLInputElement).checked);
  }

  protected setSpeakingDone(event: Event): void {
    const day = this.day();
    if (day) this.store.setSpeakingDone(day.id, (event.target as HTMLInputElement).checked);
  }

  protected setAnswer(index: number, event: Event): void {
    const day = this.day();
    if (day) this.store.setAnswer(day.id, index, (event.target as HTMLTextAreaElement).value);
  }
}
