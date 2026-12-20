/**
 * Kiểu dữ liệu của khu ENGLISH CLASS: những bài người học đã học trên lớp, nạp
 * vào app để ôn lại và làm bài tập.
 *
 * Mỗi bài là một bộ tài liệu trọn vẹn (bài mẫu, khung trả lời, ngữ pháp, từ vựng,
 * bài tập), nên kiểu dữ liệu đi theo đúng các phần của tài liệu chứ không ép vào
 * khuôn của khu Luyện nói.
 *
 * Nội dung bài học viết bằng tiếng Việt như tài liệu gốc và KHÔNG dịch theo nút
 * đổi ngôn ngữ: đó là dữ liệu học, không phải giao diện.
 */

/** Một mục từ vựng. `id` là khoá để câu mẫu trỏ tới khi tô đậm cụm từ. */
export interface ClassTerm {
  readonly id: string;
  readonly term: string;
  readonly meaning: string;
  readonly example?: string;
}

export interface ClassVocabSection {
  readonly id: string;
  readonly title: string;
  readonly lead?: string;
  readonly terms: readonly ClassTerm[];
}

/**
 * Một bước trong câu trả lời mẫu. `text` có thể chứa cụm từ nâng cao viết dạng
 * `[[chữ hiện ra|id]]`, với `id` là `ClassTerm.id` của mục giải nghĩa.
 */
export interface ClassSampleStep {
  readonly step: number;
  readonly text: string;
}

/** Dàn ý của một bước: dùng khi che bài mẫu và tự nói lại. */
export interface ClassOutlineStep {
  readonly label: string;
  readonly cue: string;
}

export interface ClassSample {
  readonly id: string;
  readonly number: number;
  readonly question: string;
  readonly questionVi: string;
  /** Nhãn phần thi như tài liệu: "Part 1", "Part 3 style". */
  readonly partLabel: string;
  readonly part: 1 | 3;
  /** Độ dài nên nói, tính bằng giây: [tối thiểu, tối đa]. */
  readonly target: readonly [number, number];
  /** Mỗi phần tử là một đoạn văn; mỗi đoạn gồm một hay nhiều bước. */
  readonly paragraphs: readonly (readonly ClassSampleStep[])[];
  readonly outline: readonly ClassOutlineStep[];
}

export interface ClassFrameworkStep {
  readonly label: string;
  readonly task?: string;
  readonly example: string;
}

export interface ClassFramework {
  readonly id: string;
  readonly title: string;
  readonly lead: string;
  readonly steps: readonly ClassFrameworkStep[];
}

export interface ClassGrammarPoint {
  readonly structure: string;
  readonly usage: string;
  readonly examples: readonly string[];
}

export interface ClassMarker {
  readonly role: string;
  readonly phrase: string;
  readonly example: string;
}

export interface ClassUpgrade {
  readonly basic: string;
  readonly upgraded: string;
}

/** Bài điền từ: câu tách làm hai nửa quanh chỗ trống. */
export interface ClassFillItem {
  readonly before: string;
  readonly after: string;
  /** Đáp án đã chia đúng dạng. */
  readonly answer: string;
  /** Dạng gốc của đáp án, đúng như trong ngân hàng từ. */
  readonly base: string;
}

export interface ClassMatchItem {
  readonly left: string;
  /** Mã của đáp án đúng trong `options`. */
  readonly answer: string;
}

export interface ClassMatchOption {
  readonly id: string;
  readonly text: string;
}

export interface ClassRewriteItem {
  readonly prompt: string;
  readonly suggestion: string;
}

export interface ClassSpeakingPrompt {
  readonly question: string;
  readonly part: 1 | 3;
  readonly target: readonly [number, number];
  readonly note?: string;
}

export interface ClassExercises {
  readonly fill: {
    readonly title: string;
    readonly bank: readonly string[];
    readonly items: readonly ClassFillItem[];
  };
  readonly match: {
    readonly title: string;
    readonly items: readonly ClassMatchItem[];
    readonly options: readonly ClassMatchOption[];
  };
  readonly rewrite: {
    readonly title: string;
    readonly items: readonly ClassRewriteItem[];
  };
  readonly speaking: {
    readonly title: string;
    readonly items: readonly ClassSpeakingPrompt[];
  };
  readonly checklist: readonly string[];
}

export interface ClassGuideStep {
  readonly label: string;
  readonly text: string;
}

export interface ClassLesson {
  readonly id: string;
  /** Ngày học trên lớp, dạng YYYY-MM-DD. */
  readonly date: string;
  readonly course: string;
  readonly title: string;
  readonly subtitle: string;
  readonly target: string;
  readonly tags: readonly string[];
  readonly guide: readonly ClassGuideStep[];
  readonly guideNote: string;
  readonly samples: readonly ClassSample[];
  readonly frameworks: readonly ClassFramework[];
  readonly hedgeTip: { readonly title: string; readonly text: string; readonly phrases: readonly string[] };
  readonly grammar: readonly ClassGrammarPoint[];
  readonly markers: readonly ClassMarker[];
  readonly vocab: readonly ClassVocabSection[];
  readonly adjectives: { readonly praise: readonly ClassTerm[]; readonly criticism: readonly ClassTerm[] };
  readonly idiomNote: string;
  readonly upgrades: readonly ClassUpgrade[];
  readonly exercises: ClassExercises;
}

/** Một đoạn của câu mẫu sau khi tách `[[...|id]]`. */
export interface MarkedSegment {
  readonly text: string;
  /** Có khi đoạn này là cụm từ nâng cao. */
  readonly termId?: string;
}

export function parseMarked(text: string): MarkedSegment[] {
  return text
    .split(/(\[\[[^\]]+\]\])/)
    .filter(Boolean)
    .map((part) => {
      if (!part.startsWith('[[')) return { text: part };
      const [shown, termId] = part.slice(2, -2).split('|');
      return { text: shown, termId: termId || undefined };
    });
}

/** Câu chữ trơn (bỏ dấu `[[...|id]]`), để đọc to hay đếm từ. */
export function plainText(text: string): string {
  return text.replace(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, '$1');
}

/** Mọi mục từ vựng của một bài, kể cả bảng tính từ, tra theo `id`. */
export function termIndex(lesson: ClassLesson): Map<string, ClassTerm> {
  const index = new Map<string, ClassTerm>();
  for (const section of lesson.vocab) {
    for (const term of section.terms) index.set(term.id, term);
  }
  for (const term of [...lesson.adjectives.praise, ...lesson.adjectives.criticism]) {
    index.set(term.id, term);
  }
  return index;
}

/** So đáp án tự gõ: bỏ hoa thường, dấu câu thừa và khoảng trắng lặp. */
export function normalizeAnswer(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[.,!?;:]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
