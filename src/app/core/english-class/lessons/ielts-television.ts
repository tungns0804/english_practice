import type { ClassLesson } from '../class.model';

/**
 * Bài "IELTS Speaking: Television" — tài liệu luyện đọc to và ôn tập chủ đề TV &
 * Entertainment, mục tiêu band 6.5–7.0.
 *
 * Chép theo tài liệu gốc (IELTS-Speaking-Television.pdf). Cụm in đậm đỏ trong bài
 * mẫu viết dạng `[[chữ|id]]`; `id` trỏ tới một mục ở bảng từ vựng bên dưới để bấm
 * vào là xem nghĩa. Riêng phần dàn ý (`outline`) là phần thêm, để luyện lượt 3:
 * che bài mẫu và tự nói lại theo khung.
 */
export const IELTS_TELEVISION: ClassLesson = {
  id: 'ielts-speaking-television',
  date: '2026-12-20',
  course: 'IELTS Speaking',
  title: 'IELTS Speaking: Television',
  subtitle: 'Luyện đọc to và ôn tập chủ đề TV & Entertainment',
  target: 'Band 6.5–7.0',
  tags: ['4 bài mẫu', 'Khung trả lời', 'Ngữ pháp', 'Phrasal verbs', 'Collocations', 'Idioms', 'Bài tập'],

  guide: [
    { label: 'Lượt 1', text: 'Đọc thầm bài mẫu, để ý các cụm in đậm, bấm vào để xem nghĩa.' },
    {
      label: 'Lượt 2',
      text: 'Đọc to từng câu trả lời và tự ghi âm. Câu Part 1 nên dài khoảng 20–30 giây, câu Part 3 khoảng 45–60 giây.',
    },
    { label: 'Lượt 3', text: 'Chuyển sang chế độ “Tự nói theo khung”: che bài mẫu, chỉ nhìn dàn ý và nói lại bằng ý của mình.' },
    { label: 'Lượt 4', text: 'Làm phần Bài tập rồi mới bấm kiểm tra đáp án.' },
  ],
  guideNote:
    'Hãy học khung và cụm từ, đừng học thuộc nguyên bài. Giám khảo nhận ra câu trả lời học thuộc và sẽ trừ điểm.',

  // ── 1. Bài mẫu ───────────────────────────────────────────────────────────
  samples: [
    {
      id: 'q1',
      number: 1,
      question: 'When did you last watch television?',
      questionVi: 'Lần gần nhất bạn xem TV là khi nào?',
      partLabel: 'Part 1',
      part: 1,
      target: [20, 30],
      paragraphs: [
        [
          {
            step: 1,
            text: 'It was about two months ago, when I [[stayed up late|stay-up]] to watch Arsenal take on PSG in a [[live broadcast|live-broadcast]].',
          },
          {
            step: 2,
            text: "I've been a [[die-hard|die-hard-fan]] Arsenal fan since secondary school, so there was no way I was going to miss it.",
          },
          {
            step: 3,
            text: 'The match [[kicked off|kick-off]] at around 3 a.m. Vietnam time, so I had to set an alarm and drag myself out of bed.',
          },
          {
            step: 4,
            text: 'It was totally worth it, though. I was [[glued to the screen|glued-to-screen]] for the full ninety minutes, because it was a [[nail-biting|nail-biting]] game right up to the final whistle.',
          },
          { step: 5, text: 'Apart from football, I rarely [[switch on|switch-on]] the TV these days.' },
        ],
      ],
      outline: [
        { label: 'Answer', cue: 'Khoảng 2 tháng trước — thức khuya xem Arsenal gặp PSG trực tiếp.' },
        { label: 'Reason', cue: 'Fan cứng Arsenal từ cấp 2 → không đời nào bỏ lỡ.' },
        { label: 'Example', cue: 'Trận bắt đầu lúc 3 giờ sáng → đặt báo thức, lê mình dậy.' },
        { label: 'Feeling', cue: 'Hoàn toàn xứng đáng — dán mắt vào màn hình, gay cấn tới phút cuối.' },
        { label: 'Extra', cue: 'Ngoài bóng đá thì dạo này hiếm khi bật TV.' },
      ],
    },
    {
      id: 'q2',
      number: 2,
      question: 'What do you usually watch on television?',
      questionVi: 'Bạn thường xem gì trên TV?',
      partLabel: 'Part 1',
      part: 1,
      target: [20, 30],
      paragraphs: [
        [
          { step: 1, text: 'These days I mostly watch YouTube on my smart TV, plus the evening news.' },
          {
            step: 2,
            text: 'On YouTube, I usually go for tech reviews and football highlights, mainly because watching them is my way of [[switching off|switch-off]] after a long day at work.',
          },
          {
            step: 3,
            text: "At weekends, I sometimes [[catch up on|catch-up-on]] episodes of a series I've missed. The news, on the other hand, is quite [[informative|informative]] and helps me [[keep up with|keep-up-with]] current affairs, like changes in traffic laws or the economy.",
          },
          { step: 4, text: 'If I skip it for a few days, I feel a bit [[out of the loop|out-of-the-loop]].' },
        ],
      ],
      outline: [
        { label: 'Answer', cue: 'Chủ yếu xem YouTube trên smart TV, cộng thêm bản tin buổi tối.' },
        { label: 'Reason', cue: 'Tech review, highlight bóng đá → cách để thư giãn sau giờ làm.' },
        { label: 'Example', cue: 'Cuối tuần xem bù phim bị lỡ; còn tin tức thì giúp theo kịp thời sự (luật giao thông, kinh tế).' },
        { label: 'Feeling', cue: 'Bỏ vài hôm là thấy mình lạc hậu thông tin.' },
      ],
    },
    {
      id: 'q3',
      number: 3,
      question: 'What are some popular programmes in your country?',
      questionVi: 'Ở nước bạn có những chương trình TV nào phổ biến?',
      partLabel: 'Part 1',
      part: 1,
      target: [20, 30],
      paragraphs: [
        [
          {
            step: 1,
            text: "To be honest, [[I'm not much of a TV person|not-much-of-a-person]] nowadays, but I can tell you about the ones I grew up with.",
          },
          { step: 2, text: 'When I was a kid, I [[was hooked on|be-hooked-on]] VTV6, a channel aimed at young people.' },
          {
            step: 3,
            text: 'One show I never missed was 5S Online, a [[long-running|long-running]] sitcom about a group of teenagers.',
          },
          {
            step: 4,
            text: 'It was [[hilarious|hilarious]] and [[relatable|relatable]], which is why it [[attracted high ratings|attract-high-ratings]] among students back then.',
          },
          {
            step: 5,
            text: "As I [[grew out of|grow-out-of]] teen shows, though, I switched to VTV1, because I want to keep track of government policies that directly affect people's daily lives.",
          },
          { step: 6, text: 'I also [[tune in to|tune-in]] international news to stay on top of global tech trends.' },
        ],
      ],
      outline: [
        { label: 'Rào trước', cue: 'Thật ra giờ không hay xem TV, nhưng kể về các chương trình hồi nhỏ.' },
        { label: 'Hồi nhỏ', cue: 'Mê kênh VTV6 — kênh dành cho giới trẻ.' },
        { label: 'Ví dụ', cue: '5S Online — sitcom dài kỳ về một nhóm teen.' },
        { label: 'Vì sao hot', cue: 'Hài, dễ đồng cảm → rating cao trong học sinh.' },
        { label: 'Bây giờ', cue: 'Lớn lên hết mê → chuyển sang VTV1 theo dõi chính sách.' },
        { label: 'Extra', cue: 'Xem thêm tin quốc tế để nắm xu hướng công nghệ.' },
      ],
    },
    {
      id: 'q4',
      number: 4,
      question: 'Why do you think some TV programmes are popular?',
      questionVi: 'Theo bạn vì sao một số chương trình TV lại được yêu thích?',
      partLabel: 'Part 3 style',
      part: 3,
      target: [45, 60],
      paragraphs: [
        [
          { step: 1, text: "I'd say there are a few key reasons." },
          {
            step: 2,
            text: "The most obvious one is that people need some [[light entertainment|light-entertainment]] to [[switch off|switch-off]] after a long day at school or work. After eight hours in an office, most people just want to [[zone out|zone-out]] on the sofa and watch something that doesn't require much thinking.",
          },
        ],
        [
          {
            step: 3,
            text: 'Another reason is that national channels play a vital role in keeping the public informed. In Vietnam, for example, millions of households [[tune in to|tune-in]] the evening news in the [[prime-time slot|prime-time-slot]], so it can [[reach a wide audience|reach-wide-audience]] almost instantly.',
          },
        ],
        [
          {
            step: 4,
            text: "On top of that, there's [[something for everyone|something-for-everyone]]. Football fans have live matches, people who enjoy current affairs have [[current affairs programmes|current-affairs]], and children have cartoons. Some programmes are [[gripping|gripping]], while others have real [[educational value|educational-value]].",
          },
        ],
        [
          {
            step: 5,
            text: "And perhaps the biggest factor is that most of them are on [[free-to-air channels|free-to-air]], so they're accessible to almost everyone, even in rural areas.",
          },
          {
            step: 6,
            text: 'That said, I think TV is gradually [[losing ground to|lose-ground-to]] streaming platforms, where young people can [[binge-watch|binge-watch]] whatever they like. So traditional programmes will need to keep evolving to stay popular.',
          },
        ],
      ],
      outline: [
        { label: 'Mở bài', cue: "I'd say there are a few key reasons." },
        { label: 'Lý do 1', cue: 'Cần giải trí nhẹ nhàng để thư giãn sau giờ học/làm → nằm sofa thả hồn.' },
        { label: 'Lý do 2 + ví dụ', cue: 'Kênh quốc gia giữ công chúng được cập nhật — VN: hàng triệu nhà xem thời sự giờ vàng.' },
        { label: 'Lý do 3', cue: 'Ai cũng có thứ hợp: bóng đá, thời sự, hoạt hình; vừa cuốn hút vừa có giá trị giáo dục.' },
        { label: 'Lý do mạnh nhất', cue: 'Phần lớn là kênh miễn phí → ai cũng xem được, kể cả vùng nông thôn.' },
        { label: 'Phản biện', cue: 'That said… TV đang mất dần vị thế vào streaming → phải đổi mới.' },
      ],
    },
  ],

  // ── 2. Khung trả lời ─────────────────────────────────────────────────────
  frameworks: [
    {
      id: 'part1',
      title: 'Part 1: khung A-R-E-F (+1)',
      lead: 'Dùng cho mọi câu hỏi Part 1. Mỗi bước một câu là đủ 20–30 giây.',
      steps: [
        { label: 'Answer', task: 'Trả lời thẳng câu hỏi', example: 'It was about two months ago…' },
        { label: 'Reason', task: 'Nêu lý do', example: "I've been a die-hard fan…" },
        { label: 'Example', task: 'Chi tiết, ví dụ cụ thể', example: 'It kicked off at 3 a.m.…' },
        { label: 'Feeling', task: 'Cảm xúc, đánh giá', example: 'It was totally worth it…' },
        { label: 'Extra', task: 'Câu kết mở rộng', example: 'Apart from football, I rarely…' },
      ],
    },
    {
      id: 'part3',
      title: 'Part 3: khung nhiều lý do + phản biện',
      lead: 'Dùng cho câu hỏi “Why…/ Do you think…”. Kết bằng một câu phản biện để câu trả lời có chiều sâu.',
      steps: [
        { label: 'Mở bài', example: "I'd say there are a few key reasons." },
        { label: 'Lý do 1 + giải thích', example: 'The most obvious one is that…' },
        { label: 'Lý do 2 + ví dụ', example: 'Another reason is that… For example,…' },
        { label: 'Lý do 3', example: 'On top of that,…' },
        { label: 'Lý do mạnh nhất', example: 'And perhaps the biggest factor is…' },
        { label: 'Phản biện', example: 'That said,… / Having said that,…' },
      ],
    },
  ],
  hedgeTip: {
    title: 'Câu “rào trước” khi gặp câu hỏi khó',
    text: 'Câu này vừa thành thật vừa cho bạn 2–3 giây để nghĩ ý. Sau đó dùng mốc thời gian để so sánh quá khứ và hiện tại.',
    phrases: [
      "To be honest, I'm not much of a … person, but I can tell you about…",
      'When I was a kid, …',
      'As I grew out of …, I switched to …',
    ],
  },

  // ── 3. Ngữ pháp ──────────────────────────────────────────────────────────
  grammar: [
    {
      structure: 'Present perfect + since',
      usage: 'Việc bắt đầu trong quá khứ, vẫn đúng đến nay',
      examples: ["I've been a die-hard Arsenal fan since secondary school."],
    },
    {
      structure: 'Past simple + when',
      usage: 'Kể một sự việc đã xong, có mốc thời gian',
      examples: ['It was about two months ago, when I stayed up late…'],
    },
    {
      structure: 'there was no way + S + was going to',
      usage: 'Nhấn mạnh “không đời nào” (quá khứ)',
      examples: ['…so there was no way I was going to miss it.'],
    },
    {
      structure: 'had to + V',
      usage: 'Buộc phải làm trong quá khứ',
      examples: ['I had to set an alarm and drag myself out of bed.'],
    },
    {
      structure: 'Gerund làm chủ ngữ · my way of + V-ing',
      usage: 'Dùng V-ing như danh từ, câu tự nhiên hơn',
      examples: ['Watching them is my way of switching off.'],
    },
    {
      structure: 'Zero conditional',
      usage: 'If + hiện tại, hiện tại: sự thật, thói quen',
      examples: ['If I skip it for a few days, I feel a bit out of the loop.'],
    },
    {
      structure: 'Mệnh đề quan hệ rút gọn',
      usage: 'Bỏ “which is / that is” cho gọn',
      examples: ['VTV6, a channel (that is) aimed at young people.', "a series (that) I've missed"],
    },
    {
      structure: ', which is why…',
      usage: 'Nối kết quả với cả mệnh đề trước',
      examples: ['It was hilarious and relatable, which is why it attracted high ratings.'],
    },
    {
      structure: 'Mệnh đề quan hệ với where',
      usage: 'Bổ nghĩa cho nơi chốn (kể cả nền tảng)',
      examples: ['streaming platforms, where young people can binge-watch…'],
    },
    {
      structure: 'As + S + V, …',
      usage: '“Khi / trong lúc”, diễn tả sự thay đổi dần',
      examples: ['As I grew out of teen shows, I switched to VTV1.'],
    },
    {
      structure: "I'd say (that)…",
      usage: 'Nêu ý kiến mềm mại, tự nhiên hơn “I think”',
      examples: ["I'd say there are a few key reasons."],
    },
    {
      structure: 'The most + adj + one is that…',
      usage: 'So sánh nhất để mở lý do',
      examples: ['The most obvious one is that people need…'],
    },
    {
      structure: 'keep + V-ing · need to + V',
      usage: 'Tiếp tục làm gì; cần làm gì',
      examples: ['…will need to keep evolving to stay popular.'],
    },
    {
      structure: 'to + V chỉ mục đích',
      usage: 'Giải thích “để làm gì”',
      examples: ['I tune in to international news to stay on top of…'],
    },
  ],
  markers: [
    { role: 'Đối lập (cuối câu)', phrase: '…, though.', example: 'It was totally worth it, though.' },
    { role: 'Đối lập (giữa 2 ý)', phrase: 'on the other hand', example: 'The news, on the other hand, is quite informative.' },
    { role: 'Thêm ý', phrase: 'On top of that / Another reason is', example: "On top of that, there's something for everyone." },
    { role: 'Ví dụ', phrase: 'for example / like', example: '…current affairs, like changes in traffic laws.' },
    { role: 'Ngoại trừ', phrase: 'Apart from', example: 'Apart from football, I rarely switch on the TV.' },
    { role: 'Phản biện', phrase: 'That said / Having said that', example: 'That said, TV is gradually losing ground to…' },
    { role: 'Thành thật', phrase: 'To be honest', example: "To be honest, I'm not much of a TV person." },
  ],

  // ── 4–6. Từ vựng ─────────────────────────────────────────────────────────
  vocab: [
    {
      id: 'phrasal',
      title: 'Phrasal verbs',
      terms: [
        { id: 'switch-on', term: 'switch on / turn off', meaning: 'bật / tắt', example: 'I switch on the news while having dinner.' },
        { id: 'flick-through', term: 'flick through (channels)', meaning: 'chuyển kênh liên tục', example: "I often flick through channels when I'm bored." },
        { id: 'tune-in', term: 'tune in (to)', meaning: 'bật để xem hoặc nghe', example: 'Millions tune in to the evening news.' },
        { id: 'catch-up-on', term: 'catch up on', meaning: 'xem bù', example: 'I catch up on missed episodes at the weekend.' },
        { id: 'switch-off', term: 'switch off', meaning: 'thư giãn, không nghĩ gì', example: 'Comedy helps me switch off.' },
        { id: 'zone-out', term: 'zone out', meaning: 'thả hồn, xem vô thức', example: 'Sometimes I just zone out in front of the TV.' },
        { id: 'keep-up-with', term: 'keep up with', meaning: 'theo kịp', example: 'I watch the news to keep up with current affairs.' },
        { id: 'grow-out-of', term: 'grow out of', meaning: 'lớn lên thì hết thích', example: 'I grew out of cartoons when I was 12.' },
        { id: 'be-hooked-on', term: 'be hooked on', meaning: 'nghiện, mê', example: 'I was hooked on Korean dramas last year.' },
        { id: 'stay-up', term: 'stay up (late)', meaning: 'thức khuya', example: 'I stayed up to watch the Champions League final.' },
        { id: 'kick-off', term: 'kick off', meaning: '(trận đấu) bắt đầu', example: 'The match kicked off at 3 a.m.' },
        { id: 'take-on', term: 'take on', meaning: 'đối đầu với', example: 'Arsenal took on PSG last night.' },
        { id: 'drag-out-of-bed', term: 'drag oneself out of bed', meaning: 'lê mình ra khỏi giường', example: 'I had to drag myself out of bed at 3 a.m.' },
      ],
    },
    {
      id: 'collocations',
      title: 'Collocations',
      terms: [
        { id: 'prime-time-slot', term: 'prime-time slot', meaning: 'khung giờ vàng', example: 'The show airs in the prime-time slot.' },
        { id: 'live-broadcast', term: 'a live broadcast', meaning: 'phát sóng trực tiếp', example: 'I watched the final in a live broadcast.' },
        { id: 'long-running', term: 'a long-running series', meaning: 'phim chiếu dài kỳ', example: "It's one of the longest-running series in Vietnam." },
        { id: 'binge-watch', term: 'binge-watch a series', meaning: 'cày phim', example: 'I binge-watched the whole series in two days.' },
        { id: 'reality-show', term: 'reality / game / talk show', meaning: 'chương trình thực tế / trò chơi / trò chuyện', example: 'My parents love game shows.' },
        { id: 'current-affairs', term: 'current affairs programme', meaning: 'chương trình thời sự', example: 'VTV1 has many current affairs programmes.' },
        { id: 'reach-wide-audience', term: 'reach a wide audience', meaning: 'tiếp cận nhiều khán giả', example: 'TV can reach a wide audience instantly.' },
        { id: 'attract-high-ratings', term: 'attract high ratings', meaning: 'có rating cao', example: 'The sitcom attracted high ratings.' },
        { id: 'free-to-air', term: 'free-to-air channel', meaning: 'kênh miễn phí', example: 'Most channels in Vietnam are free-to-air.' },
        { id: 'light-entertainment', term: 'light entertainment', meaning: 'giải trí nhẹ nhàng', example: 'People want light entertainment after work.' },
        { id: 'mindless-entertainment', term: 'mindless entertainment', meaning: 'giải trí vô bổ', example: 'Some reality shows are just mindless entertainment.' },
        { id: 'educational-value', term: 'educational value', meaning: 'giá trị giáo dục', example: 'Documentaries have real educational value.' },
        { id: 'keep-public-informed', term: 'keep the public informed', meaning: 'giữ công chúng được cập nhật', example: 'National channels keep the public informed.' },
        { id: 'die-hard-fan', term: 'die-hard fan', meaning: 'fan cứng', example: "I'm a die-hard Arsenal fan." },
        { id: 'couch-potato', term: 'couch potato', meaning: 'người ngồi lì xem TV', example: 'I turn into a couch potato at weekends.' },
      ],
    },
    {
      id: 'idioms',
      title: 'Idioms & cụm diễn đạt tự nhiên',
      terms: [
        { id: 'glued-to-screen', term: 'glued to the screen', meaning: 'dán mắt vào màn hình', example: "I'm glued to the screen whenever there's a big match on." },
        { id: 'out-of-the-loop', term: 'out of the loop', meaning: 'lạc hậu thông tin', example: 'If I skip the news, I feel out of the loop.' },
        { id: 'something-for-everyone', term: 'something for everyone', meaning: 'ai cũng có thứ hợp', example: "There's something for everyone on TV." },
        { id: 'lose-ground-to', term: 'lose ground to', meaning: 'dần mất vị thế vào tay', example: 'TV is losing ground to streaming platforms.' },
        { id: 'stay-on-top-of', term: 'stay on top of', meaning: 'nắm chắc, theo sát', example: 'I read tech news to stay on top of trends.' },
        { id: 'not-much-of-a-person', term: 'not much of a … person', meaning: 'không phải tuýp người thích…', example: "I'm not much of a TV person, to be honest." },
        { id: 'final-whistle', term: 'right up to the final whistle', meaning: 'đến tận tiếng còi kết thúc', example: 'It was tense right up to the final whistle.' },
        { id: 'totally-worth-it', term: 'totally worth it', meaning: 'hoàn toàn xứng đáng', example: 'Waking up at 3 a.m. was totally worth it.' },
      ],
    },
  ],
  adjectives: {
    praise: [
      { id: 'gripping', term: 'gripping', meaning: 'cuốn hút' },
      { id: 'thought-provoking', term: 'thought-provoking', meaning: 'đáng suy ngẫm' },
      { id: 'hilarious', term: 'hilarious', meaning: 'rất hài' },
      { id: 'informative', term: 'informative', meaning: 'nhiều thông tin' },
      { id: 'relatable', term: 'relatable', meaning: 'dễ đồng cảm' },
      { id: 'nail-biting', term: 'nail-biting', meaning: 'hồi hộp, gay cấn' },
    ],
    criticism: [
      { id: 'dull', term: 'dull', meaning: 'nhạt' },
      { id: 'repetitive', term: 'repetitive', meaning: 'lặp đi lặp lại' },
      { id: 'over-the-top', term: 'over-the-top', meaning: 'quá lố' },
      { id: 'predictable', term: 'predictable', meaning: 'dễ đoán' },
    ],
  },
  idiomNote:
    'Chỉ dùng 1–2 idiom mỗi phần thi. Mỗi câu trả lời có khoảng 4–6 cụm nâng cao là đủ cho band 6.5–7. Nhồi thêm sẽ thành gượng ép và bị trừ điểm Lexical Resource vì dùng từ thiếu tự nhiên.',
  upgrades: [
    { basic: 'I like watching football.', upgraded: "I'm glued to the screen whenever there's a big match on." },
    { basic: 'I watch TV to relax.', upgraded: 'Watching TV is my way of switching off after work.' },
    { basic: 'The show is very popular.', upgraded: 'The show attracts high ratings in the prime-time slot.' },
    { basic: "I don't watch TV much.", upgraded: "I'm not much of a TV person, to be honest." },
    { basic: 'The match was very exciting.', upgraded: 'It was a nail-biting game right up to the final whistle.' },
    { basic: 'I watch the news to know what happens.', upgraded: 'I tune in to the news to keep up with current affairs.' },
  ],

  // ── 7. Bài tập ───────────────────────────────────────────────────────────
  exercises: {
    fill: {
      title: 'Điền phrasal verb đúng dạng (dùng mỗi cụm 1 lần)',
      bank: ['catch up on', 'grow out of', 'tune in to', 'zone out', 'stay up', 'keep up with'],
      items: [
        { before: 'I', after: 'late last night to watch the final.', answer: 'stayed up', base: 'stay up' },
        { before: 'When I was 13, I', after: 'cartoons and started watching dramas.', answer: 'grew out of', base: 'grow out of' },
        { before: 'I read the news every morning to', after: "what's happening in the world.", answer: 'keep up with', base: 'keep up with' },
        { before: 'Millions of people', after: "the New Year's Eve show every year.", answer: 'tune in to', base: 'tune in to' },
        { before: 'After a stressful day, I just want to', after: 'in front of the TV.', answer: 'zone out', base: 'zone out' },
        { before: "I was too busy last week, so I'll", after: 'the episodes I missed this weekend.', answer: 'catch up on', base: 'catch up on' },
      ],
    },
    match: {
      title: 'Nối collocation với nghĩa',
      items: [
        { left: 'prime-time slot', answer: 'c' },
        { left: 'free-to-air', answer: 'e' },
        { left: 'binge-watch', answer: 'd' },
        { left: 'couch potato', answer: 'a' },
        { left: 'nail-biting', answer: 'b' },
      ],
      options: [
        { id: 'a', text: 'người ngồi lì xem TV' },
        { id: 'b', text: 'hồi hộp, gay cấn' },
        { id: 'c', text: 'khung giờ vàng' },
        { id: 'd', text: 'xem liền một mạch nhiều tập' },
        { id: 'e', text: 'miễn phí, không cần trả tiền' },
      ],
    },
    rewrite: {
      title: 'Nâng cấp câu (viết lại bằng cụm đã học)',
      items: [
        {
          prompt: 'The film was very interesting and I could not stop watching it.',
          suggestion: 'The film was absolutely gripping. I was glued to the screen from start to finish.',
        },
        {
          prompt: "I don't know the latest news because I didn't watch TV this week.",
          suggestion: "I feel a bit out of the loop because I haven't tuned in to the news this week.",
        },
        {
          prompt: 'Young people now watch Netflix more than TV.',
          suggestion: 'TV is gradually losing ground to streaming platforms like Netflix, especially among young people.',
        },
      ],
    },
    speaking: {
      title: 'Luyện nói (tự ghi âm, dùng khung trả lời)',
      items: [
        { question: 'Do you prefer watching TV alone or with others? Why?', part: 1, target: [20, 30] },
        { question: 'Did you watch a lot of TV when you were a child?', part: 1, target: [20, 30] },
        { question: 'Do you think children should be allowed to watch TV every day?', part: 1, target: [20, 30] },
        {
          question: 'Will TV still be popular in the future?',
          part: 3,
          target: [45, 60],
          note: 'Part 3: dùng khung nhiều lý do + phản biện',
        },
      ],
    },
    checklist: [
      'Mỗi câu Part 1 có đủ 3–5 câu, dài 20–30 giây',
      'Trả lời thẳng câu hỏi ngay ở câu đầu',
      'Có ít nhất 1 lý do và 1 ví dụ cụ thể',
      'Dùng được 2–4 cụm từ trong tài liệu một cách tự nhiên',
      'Chia đúng thì: quá khứ khi kể chuyện cũ, hiện tại khi nói thói quen',
      'Không ngập ngừng quá 3 giây giữa các câu',
      'Part 3 có câu phản biện (That said…)',
    ],
  },
};
