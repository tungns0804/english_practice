import type { DailyPractice } from '../daily.model';

/** Ngày 25/12 — tuần 1, chủ đề WEATHER. Chép theo bảng kế hoạch, chỉ lấy phần Nói; bảng chưa có từ mới. */
export const DAILY_2026_12_25: DailyPractice = {
  id: '2026-12-25',
  week: 1,
  level: 'Foundation',
  topic: 'Weather',
  speaking: {
    questions: [
      'What is the climate like in your country?',
      'What do you think are the effects of climate change in recent years?',
      'Would you like to visit other cities that have different climates from where you live?',
      'Would you prefer to live in a place that has the same weather all year, or a place that has four seasons?',
      "Does the weather affect people's lives in your country?",
    ],
    vocab: [
      { term: 'hot and humid', ipa: '/ˌhɑːt ən ˈhjuːmɪd/', meaning: 'nóng ẩm' },
      { term: 'distinct seasons', ipa: '/dɪˌstɪŋkt ˈsiːznz/', meaning: 'các mùa rõ rệt' },
      { term: 'experiencing the shift', ipa: '/ɪkˈspɪriənsɪŋ ðə ˈʃɪft/', meaning: 'đang trải qua sự thay đổi, chuyển biến' },
      { term: 'fall ill', ipa: '/ˌfɔːl ˈɪl/', meaning: 'đổ bệnh, bị ốm' },
    ],
    note: 'Xem file SPEAKING, trang 5.',
  },
  extraVocab: [],
};
