import { Injectable, signal } from '@angular/core';

import { readJson, writeJson } from '../services/local-storage';

/** Giữ tiền tố `toeic-practice:` như mọi khoá khác của app. */
const STORAGE_KEY = 'toeic-practice:daily';

/** Tiến độ của một ngày. Chưa làm gì thì chưa có. */
export interface DailyState {
  /** Hai ô FINISH của bảng kế hoạch. */
  listeningDone: boolean;
  speakingDone: boolean;
  /** Câu trả lời tự viết cho từng câu Nói, theo thứ tự câu. */
  answers: Record<string, string>;
  /** `id` các mục từ đã nhớ (xem `drillItems`). */
  known: string[];
}

const EMPTY: DailyState = { listeningDone: false, speakingDone: false, answers: {}, known: [] };

/** Tiến độ Daily Practice, ghi xuống localStorage ngay khi đổi. */
@Injectable({ providedIn: 'root' })
export class DailyStore {
  private readonly state = signal<Record<string, DailyState>>(
    sanitize(readJson<unknown>(STORAGE_KEY, {})),
  );

  of(dayId: string): DailyState {
    return this.state()[dayId] ?? EMPTY;
  }

  setListeningDone(dayId: string, done: boolean): void {
    this.patch(dayId, () => ({ listeningDone: done }));
  }

  setSpeakingDone(dayId: string, done: boolean): void {
    this.patch(dayId, () => ({ speakingDone: done }));
  }

  setAnswer(dayId: string, index: number, value: string): void {
    this.patch(dayId, (s) => ({ answers: { ...s.answers, [index]: value } }));
  }

  /** Ghi kết quả một lượt luyện: nhớ thì thêm vào `known`, quên thì bỏ ra. */
  markWord(dayId: string, itemId: string, remembered: boolean): void {
    this.patch(dayId, (s) => {
      const rest = s.known.filter((id) => id !== itemId);
      return { known: remembered ? [...rest, itemId] : rest };
    });
  }

  resetWords(dayId: string): void {
    this.patch(dayId, () => ({ known: [] }));
  }

  private patch(dayId: string, change: (current: DailyState) => Partial<DailyState>): void {
    const current = this.of(dayId);
    const next = { ...this.state(), [dayId]: { ...current, ...change(current) } };
    this.state.set(next);
    writeJson(STORAGE_KEY, next);
  }
}

function sanitize(raw: unknown): Record<string, DailyState> {
  const out: Record<string, DailyState> = {};
  if (!isRecord(raw)) return out;
  for (const [dayId, value] of Object.entries(raw)) {
    if (!isRecord(value)) continue;
    const answers: Record<string, string> = {};
    if (isRecord(value['answers'])) {
      for (const [k, v] of Object.entries(value['answers'])) if (typeof v === 'string') answers[k] = v;
    }
    out[dayId] = {
      listeningDone: value['listeningDone'] === true,
      speakingDone: value['speakingDone'] === true,
      answers,
      known: Array.isArray(value['known'])
        ? value['known'].filter((v): v is string => typeof v === 'string')
        : [],
    };
  }
  return out;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
