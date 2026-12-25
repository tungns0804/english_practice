import type { DailyPractice } from '../daily.model';

/** Ngày 23/12 — tuần 1, chủ đề SEASON. Chép theo bảng kế hoạch, chỉ lấy phần Nói và từ mới. */
export const DAILY_2026_12_23: DailyPractice = {
  id: '2026-12-23',
  week: 1,
  level: 'Foundation',
  topic: 'Season',
  speaking: {
    questions: [
      "What's your favourite season?",
      'What do people in your country like to do in different seasons?',
      "What's the least favourite season in your country?",
      'What are the differences between different seasons?',
      'What season is good for travelling in your hometown?',
    ],
    vocab: [
      { term: 'my favourite season has to be', meaning: 'mùa tôi thích nhất chắc chắn phải là' },
      { term: 'nothing beats', meaning: 'không gì sánh bằng, không gì tuyệt hơn' },
      { term: 'make a point of doing something', meaning: 'luôn chú ý, cố gắng làm việc gì' },
      { term: 'get some exercise', meaning: 'vận động, tập thể dục' },
      { term: 'stay indoors', meaning: 'ở trong nhà' },
      { term: 'feel less energetic', meaning: 'cảm thấy kém năng động, uể oải hơn' },
      { term: 'be accompanied by', meaning: 'đi kèm với, có (ai, cái gì) đi cùng' },
      { term: 'change colour', meaning: 'đổi màu, chuyển màu' },
      { term: 'fall off', meaning: 'rụng xuống, rơi ra' },
      { term: 'plenty of outdoor activities', meaning: 'nhiều hoạt động ngoài trời' },
      { term: 'explore nature', meaning: 'khám phá thiên nhiên' },
    ],
    note: 'Xem file SPEAKING, trang 3.',
  },
  extraVocab: [
    { term: 'clerk', pos: 'n', level: 'A2', meaning: 'nhân viên văn phòng, thư ký' },
    { term: 'cartoon', pos: 'n', level: 'A2', meaning: 'phim hoạt hình; tranh biếm hoạ' },
    { term: 'breast', pos: 'n', level: 'B2', meaning: 'ngực, vú; ức (gà, chim)' },
    { term: 'breathing', pos: 'n', level: 'B1', meaning: 'sự hít thở, hơi thở' },
    { term: 'catch', pos: 'v, n', level: 'A2, B2', meaning: 'bắt, đón lấy; sự bắt, mẻ lưới' },
    { term: 'ceiling', pos: 'n', level: 'B1', meaning: 'trần nhà' },
    { term: 'broadcast', pos: 'v, n', level: 'B2', meaning: 'phát sóng; chương trình phát sóng' },
    { term: 'cell', pos: 'n', level: 'A2', meaning: 'tế bào; phòng giam; ô' },
  ],
};
