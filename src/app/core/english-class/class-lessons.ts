import type { ClassLesson } from './class.model';
import { IELTS_TELEVISION } from './lessons/ielts-television';

/**
 * Các bài đã học trên lớp, bài MỚI NHẤT đứng đầu.
 *
 * Thêm bài mới: tạo một file trong `lessons/` theo khuôn `ClassLesson` rồi thêm
 * vào đầu mảng này. `id` là khoá lưu tiến độ nên không được đổi về sau.
 */
export const CLASS_LESSONS: readonly ClassLesson[] = [IELTS_TELEVISION];

export function findClassLesson(id: string | null | undefined): ClassLesson | undefined {
  return CLASS_LESSONS.find((lesson) => lesson.id === id);
}
