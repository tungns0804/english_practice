import type { MessageKey } from './i18n/messages';
import type { IconName } from '../shared/icon';

/**
 * Menu chính: chín mục, mỗi mục một khu của app, gom thành bốn nhóm trên thanh bên.
 *
 * Dựng theo khung của dự án minano_nihongo (thanh bên trên máy tính, thanh đáy trên
 * điện thoại, breadcrumb trên thanh trên cùng). Ở đây mỗi nhóm chỉ có MỘT trang
 * danh sách, nên không có hàng tab con như bên đó.
 *
 * Trang Hôm nay chiếm "/" — trước đây là trang chủ giới thiệu ba khu.
 */

export type NavGroupId =
  | 'today'
  | 'daily'
  | 'translate'
  | 'class'
  | 'grammar'
  | 'tenses'
  | 'vocabulary'
  | 'exercise'
  | 'speaking';

export interface NavGroup {
  readonly id: NavGroupId;
  readonly path: string;
  readonly labelKey: MessageKey;
  readonly icon: IconName;
}

// Thứ tự ở đây là thứ tự trên thanh menu đáy của điện thoại, và khớp với thứ tự
// các nhóm trên thanh bên (NAV_SECTIONS).
export const NAV_GROUPS: readonly NavGroup[] = [
  { id: 'today', path: '/', labelKey: 'app.nav.today', icon: 'calendar' },
  { id: 'daily', path: '/daily', labelKey: 'app.nav.daily', icon: 'target' },
  { id: 'translate', path: '/translate', labelKey: 'app.nav.translate', icon: 'translate' },
  { id: 'speaking', path: '/speaking', labelKey: 'app.nav.speaking', icon: 'mic' },
  { id: 'grammar', path: '/grammar', labelKey: 'app.nav.grammar', icon: 'cap' },
  { id: 'tenses', path: '/tenses', labelKey: 'app.nav.tense', icon: 'clock' },
  { id: 'vocabulary', path: '/vocabulary', labelKey: 'app.nav.vocabulary', icon: 'book' },
  { id: 'exercise', path: '/exercise', labelKey: 'app.nav.exercise', icon: 'clipboard' },
  { id: 'class', path: '/class', labelKey: 'app.nav.class', icon: 'board' },
];

/**
 * Bốn mục luôn nằm trên thanh đáy của điện thoại; các mục còn lại vào bảng "Thêm".
 * Chín ô một hàng thì mỗi ô chỉ rộng chừng 40px, chữ phải xuống hai dòng và dễ bấm
 * nhầm; bốn ô cộng nút Thêm vừa ngón cái.
 */
export const BOTTOM_NAV_MAIN: readonly NavGroupId[] = ['today', 'daily', 'translate', 'grammar'];

export interface NavSection {
  readonly id: string;
  /** null: nhóm không có tiêu đề (Hôm nay đứng riêng trên cùng). */
  readonly labelKey: MessageKey | null;
  readonly items: readonly NavGroup[];
}

const pick = (...ids: NavGroupId[]): NavGroup[] =>
  ids.map((id) => NAV_GROUPS.find((group) => group.id === id)!);

/**
 * Thanh bên gom mục theo mục đích học: luyện hằng ngày, học kiến thức nền, và
 * bài trên lớp. Chín mục xếp một dãy dài khó tìm; bốn nhóm thì nhìn là biết
 * mỗi mục để làm gì.
 */
export const NAV_SECTIONS: readonly NavSection[] = [
  { id: 'home', labelKey: null, items: pick('today') },
  { id: 'practice', labelKey: 'app.navSection.practice', items: pick('daily', 'translate', 'speaking') },
  {
    id: 'knowledge',
    labelKey: 'app.navSection.knowledge',
    items: pick('grammar', 'tenses', 'vocabulary', 'exercise'),
  },
  { id: 'class', labelKey: 'app.navSection.class', items: pick('class') },
];

/** Đường dẫn trần của một URL: bỏ query, fragment và tham số ma trận. */
export function pathOf(url: string): string {
  const path = url.split(/[?#;]/)[0];
  return path.length > 1 ? path.replace(/\/+$/, '') : '/';
}

/**
 * Nhóm của một URL, tính cả trang chi tiết nằm dưới nó (/grammar/:id thuộc Ngữ
 * pháp). null ở màn hình đang luyện tập và kết quả: ở đó menu đáy trên điện thoại
 * ẩn đi để người học tập trung và bàn phím ảo không đẩy nó lên che câu hỏi.
 */
export function groupOf(url: string): NavGroup | null {
  const path = pathOf(url);
  if (path === '/') return NAV_GROUPS[0];
  return (
    NAV_GROUPS.find(
      (group) => group.path !== '/' && (path === group.path || path.startsWith(`${group.path}/`)),
    ) ?? null
  );
}
