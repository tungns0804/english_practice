import type { DailyPractice } from './daily.model';
import { DAILY_2026_12_21 } from './days/2026-12-21';
import { DAILY_2026_12_22 } from './days/2026-12-22';
import { DAILY_2026_12_23 } from './days/2026-12-23';
import { DAILY_2026_12_24 } from './days/2026-12-24';
import { DAILY_2026_12_25 } from './days/2026-12-25';

/**
 * Các ngày Daily Practice, ngày MỚI NHẤT đứng đầu.
 *
 * Thêm ngày mới: tạo một file trong `days/` theo khuôn `DailyPractice` rồi thêm vào
 * đầu mảng này (và vào `scripts/verify-data.mjs`). `id` là khoá lưu tiến độ.
 */
export const DAILY_PRACTICES: readonly DailyPractice[] = [
  DAILY_2026_12_25,
  DAILY_2026_12_24,
  DAILY_2026_12_23,
  DAILY_2026_12_22,
  DAILY_2026_12_21,
];

export function findDaily(id: string | null | undefined): DailyPractice | undefined {
  return DAILY_PRACTICES.find((day) => day.id === id);
}
