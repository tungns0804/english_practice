import { Injectable, signal } from '@angular/core';

import { readJson, writeJson } from '../services/local-storage';

/**
 * Giữ tiền tố `toeic-practice:` như mọi khoá khác của app: localStorage gắn với
 * origin (tungns0804.github.io) chứ không gắn với tên repo, nên đổi đường dẫn
 * trang không làm mất dữ liệu — miễn là khoá không đổi.
 */
const STORAGE_KEY = 'toeic-practice:class';

/** Chữ đã gõ / mã đã chọn, theo thứ tự câu. Câu chưa làm thì không có khoá. */
export type Answers = Partial<Record<string, string>>;

/** Bài làm của một bài học. Mọi trường đều tuỳ chọn: chưa làm thì chưa có. */
export interface ClassLessonState {
  /** Bài mẫu đã đánh dấu "đã luyện xong". */
  practiced: string[];
  /** Bài điền từ: chữ đã gõ theo thứ tự câu. */
  fill: Answers;
  fillChecked: boolean;
  /** Bài nối: mã đáp án đã chọn theo thứ tự câu. */
  match: Answers;
  matchChecked: boolean;
  /** Bài viết lại câu. */
  rewrite: Answers;
  /** Thứ tự các ý đã tích trong checklist tự đánh giá. */
  checklist: number[];
}

const EMPTY: ClassLessonState = {
  practiced: [],
  fill: {},
  fillChecked: false,
  match: {},
  matchChecked: false,
  rewrite: {},
  checklist: [],
};

/**
 * Bài làm ở khu English Class. Ghi xuống localStorage ngay khi đổi: đây là công
 * sức thật của người học, đóng tab là mất thì không được.
 */
@Injectable({ providedIn: 'root' })
export class ClassStore {
  private readonly state = signal<Record<string, ClassLessonState>>(
    sanitize(readJson<unknown>(STORAGE_KEY, {})),
  );

  of(lessonId: string): ClassLessonState {
    return this.state()[lessonId] ?? EMPTY;
  }

  togglePracticed(lessonId: string, sampleId: string): void {
    this.patch(lessonId, (s) => ({
      practiced: s.practiced.includes(sampleId)
        ? s.practiced.filter((id) => id !== sampleId)
        : [...s.practiced, sampleId],
    }));
  }

  setFill(lessonId: string, index: number, value: string): void {
    this.patch(lessonId, (s) => ({ fill: { ...s.fill, [index]: value }, fillChecked: false }));
  }

  setFillChecked(lessonId: string, checked: boolean): void {
    this.patch(lessonId, () => ({ fillChecked: checked }));
  }

  resetFill(lessonId: string): void {
    this.patch(lessonId, () => ({ fill: {}, fillChecked: false }));
  }

  setMatch(lessonId: string, index: number, value: string): void {
    this.patch(lessonId, (s) => ({ match: { ...s.match, [index]: value }, matchChecked: false }));
  }

  setMatchChecked(lessonId: string, checked: boolean): void {
    this.patch(lessonId, () => ({ matchChecked: checked }));
  }

  resetMatch(lessonId: string): void {
    this.patch(lessonId, () => ({ match: {}, matchChecked: false }));
  }

  setRewrite(lessonId: string, index: number, value: string): void {
    this.patch(lessonId, (s) => ({ rewrite: { ...s.rewrite, [index]: value } }));
  }

  toggleChecklist(lessonId: string, index: number): void {
    this.patch(lessonId, (s) => ({
      checklist: s.checklist.includes(index)
        ? s.checklist.filter((i) => i !== index)
        : [...s.checklist, index],
    }));
  }

  private patch(lessonId: string, change: (current: ClassLessonState) => Partial<ClassLessonState>): void {
    const current = this.of(lessonId);
    const next = { ...this.state(), [lessonId]: { ...current, ...change(current) } };
    this.state.set(next);
    writeJson(STORAGE_KEY, next);
  }
}

/** Bảo vệ trước dữ liệu localStorage hỏng hoặc do phiên bản khác ghi ra. */
function sanitize(raw: unknown): Record<string, ClassLessonState> {
  const out: Record<string, ClassLessonState> = {};
  if (!isRecord(raw)) return out;
  for (const [lessonId, value] of Object.entries(raw)) {
    if (!isRecord(value)) continue;
    out[lessonId] = {
      practiced: stringArray(value['practiced']),
      fill: stringRecord(value['fill']),
      fillChecked: value['fillChecked'] === true,
      match: stringRecord(value['match']),
      matchChecked: value['matchChecked'] === true,
      rewrite: stringRecord(value['rewrite']),
      checklist: Array.isArray(value['checklist'])
        ? value['checklist'].filter((i): i is number => typeof i === 'number')
        : [],
    };
  }
  return out;
}

function stringArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

function stringRecord(value: unknown): Answers {
  const out: Record<string, string> = {};
  if (!isRecord(value)) return out;
  for (const [key, v] of Object.entries(value)) if (typeof v === 'string') out[key] = v;
  return out;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value);
}
