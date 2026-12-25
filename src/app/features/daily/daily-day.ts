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
  imports: [RouterLink, SpeakButton, DailyDrill],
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
  /** Ngày không có phần Nghe thì bỏ tab Nghe và mở thẳng tab Nói. */
  protected readonly tabs = computed(() =>
    this.day()?.listening ? TABS : TABS.filter((t) => t.id !== 'listening'),
  );
  protected readonly tab = computed<Tab>(() => {
    const value = this.tabParam();
    const tabs = this.tabs();
    return (tabs.find((t) => t.id === value) ?? tabs[0]).id;
  });

  /** Đáp án nghe đã mở. */
  protected readonly shown = signal<ReadonlySet<number>>(new Set());
  protected readonly hideMeaning = signal(false);
  protected readonly revealed = signal<ReadonlySet<string>>(new Set());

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

  protected toggleHide(): void {
    this.hideMeaning.update((v) => !v);
    this.revealed.set(new Set());
  }

  protected isHidden(id: string): boolean {
    return this.hideMeaning() && !this.revealed().has(id);
  }

  protected reveal(id: string): void {
    if (this.hideMeaning()) this.revealed.update((set) => new Set(set).add(id));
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
