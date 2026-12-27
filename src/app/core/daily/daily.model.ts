/**
 * Kiểu dữ liệu của khu DAILY PRACTICE: kế hoạch học 60 phút mỗi ngày theo lộ trình
 * cá nhân hoá, mỗi ngày một bài gồm ba phần — Nghe, Nói, Từ vựng bổ sung.
 *
 * Nội dung viết như tài liệu gốc và KHÔNG dịch theo nút đổi ngôn ngữ: đó là dữ liệu
 * học, không phải giao diện.
 */

export interface DailyListeningQuestion {
  readonly question: string;
  readonly answer: string;
}

/** Cụm hữu ích cho phần Nói, kèm nghĩa để luyện. */
export interface DailyUsefulPhrase {
  readonly term: string;
  /** Phiên âm IPA của cả cụm, giọng Mỹ, có hai dấu gạch chéo. */
  readonly ipa: string;
  readonly meaning: string;
}

type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

/** Từ mới bổ sung, có cấp độ CEFR như trong bảng kế hoạch. */
export interface DailyExtraWord {
  readonly term: string;
  /** Phiên âm IPA giọng Mỹ, có hai dấu gạch chéo: /əˈproʊtʃ/. */
  readonly ipa: string;
  readonly pos: string;
  /** Từ có hai từ loại khác cấp thì ghi hai cấp theo thứ tự của `pos`, vd. 'A2, B1'. */
  readonly level: CefrLevel | `${CefrLevel}, ${CefrLevel}`;
  readonly meaning: string;
}

export interface DailyPractice {
  /** Cũng là ngày học, dạng YYYY-MM-DD. Là khoá lưu tiến độ nên không được đổi. */
  readonly id: string;
  readonly week: number;
  readonly level: string;
  readonly topic: string;
  /** Bỏ trống nếu ngày đó không có phần Nghe: tab và ô hoàn thành của phần này sẽ ẩn. */
  readonly listening?: {
    /** Đường dẫn video; để trống nếu tài liệu chưa có. */
    readonly videoUrl?: string;
    readonly questions: readonly DailyListeningQuestion[];
  };
  readonly speaking: {
    readonly questions: readonly string[];
    readonly vocab: readonly DailyUsefulPhrase[];
    readonly note: string;
  };
  /** Để mảng rỗng nếu bảng chưa có từ mới: tab Từ mới sẽ ẩn. */
  readonly extraVocab: readonly DailyExtraWord[];
}

/** Một mục để luyện: cụm hữu ích hoặc từ bổ sung, gộp chung một khuôn. */
export interface DailyDrillItem {
  readonly id: string;
  readonly term: string;
  readonly ipa: string;
  readonly meaning: string;
  readonly source: 'speaking' | 'extra';
  /** Từ loại và cấp CEFR, chỉ từ bổ sung mới có. */
  readonly pos?: string;
  readonly level?: string;
}

export function drillItems(day: DailyPractice): DailyDrillItem[] {
  return [
    ...day.speaking.vocab.map((p, i) => ({
      id: `s${i}`,
      term: p.term,
      ipa: p.ipa,
      meaning: p.meaning,
      source: 'speaking' as const,
    })),
    ...day.extraVocab.map((w, i) => ({
      id: `e${i}`,
      term: w.term,
      ipa: w.ipa,
      meaning: w.meaning,
      source: 'extra' as const,
      pos: w.pos,
      level: w.level,
    })),
  ];
}
