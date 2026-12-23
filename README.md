# English Practice

Web app tự học tiếng Anh (TOEIC, IELTS Speaking), chạy hoàn toàn trên trình duyệt:
không máy chủ, không tài khoản, tiến độ lưu ở localStorage.

**Bản chạy thật:** https://tungns0804.github.io/english_practice/

## Các khu

| Khu | Đường dẫn | Nội dung |
| --- | --- | --- |
| Hôm nay | `/` | Chuỗi ngày học, mục tiêu trong ngày, thống kê 30 ngày. |
| Daily Practice | `/daily` | Kế hoạch mỗi ngày: nghe (câu hỏi + đáp án), nói (viết câu trả lời, cụm hữu ích), từ mới và luyện từ (thẻ lật, trắc nghiệm, gõ lại). |
| English Class | `/class` | Bài đã học trên lớp: bài mẫu (bấm cụm từ xem nghĩa, nghe đọc, ghi âm có bấm giờ), khung trả lời, ngữ pháp, từ vựng, bài tập có chấm điểm. |
| Ngữ pháp | `/grammar` | 59 bài tuần tự cho TOEIC Part 5 & 6. Đạt ≥ 70% mở bài kế tiếp. |
| Các thì | `/tenses` | 12 thì: công thức, cách dùng, dấu hiệu, câu ví dụ, luyện tập. |
| Từ vựng | `/vocabulary` | 557 từ theo 5 band điểm TOEIC. |
| Bài tập | `/exercise` | Bài tập chuyên đề (thể bị động). |
| Luyện nói | `/speaking` | Chủ đề IELTS Speaking: học cụm từ, luyện từ, viết câu trả lời Part 1–3. |

**Luyện dịch Việt → Anh** (A1–C2, Claude chấm và gợi ý) là trang riêng trên claude.ai, mở từ khu Daily Practice.
Mã nguồn: `artifacts/luyen-dich/index.html`.

Giao diện song ngữ Việt/Anh, có tông sáng / tối / đèn đêm.

## Chạy

```bash
npm install
npm start            # http://localhost:4200
npm run verify       # kiểm tra dữ liệu và bản dịch (CI cũng chạy lệnh này)
npm run build:pages  # bản build cho GitHub Pages
```

## Thêm nội dung

**Ngày Daily Practice** — tạo `src/app/core/daily/days/<YYYY-MM-DD>.ts` theo kiểu
`DailyPractice` (xem `2026-12-21.ts`), thêm vào đầu mảng trong `daily-practices.ts` và
vào `scripts/verify-data.mjs` nếu cần.

**Bài English Class** — tạo `src/app/core/english-class/lessons/<ten-bai>.ts` theo
kiểu `ClassLesson` (xem bài mẫu `ielts-television.ts`), rồi thêm vào đầu mảng
trong `class-lessons.ts`. Trong bài mẫu, cụm từ cần tô màu viết `[[chữ hiện ra|id]]`
với `id` là một mục trong phần từ vựng của bài. Thêm bài vào `scripts/verify-data.mjs`
để `npm run verify` kiểm tra các `id` đó.

**Từ vựng** — thư mục mới trong `data-source/` gồm `meta.json` và `vocabulary.txt`,
mỗi dòng một từ:

```
TỪ | PHIÊN ÂM | TỪ LOẠI | NGHĨA | CÂU VÍ DỤ | NGHĨA CÂU VÍ DỤ
```

Từ loại: `n v adj adv prep conj` và cho cụm nhiều từ `pv vp pp cn coll`. Một từ
chỉ thuộc một band.

**Các thì** — `data-source/<thu-muc>/tenses.json` (xem các thư mục `thi-*` có sẵn).

**Ngữ pháp** — mục lục ở `src/app/core/grammar/grammar-catalog.ts`, mỗi bài một
file trong `lessons/`, nạp qua `lesson-loaders.ts`.

**Luyện nói** — `src/app/core/speaking/speaking-topics.ts`.

Không đổi `id` của bài/chủ đề đã có: tiến độ đã lưu gắn vào `id`.

## Triển khai

Mỗi lần push lên `main`, workflow `.github/workflows/deploy-pages.yml` chạy
`npm run verify`, build và đưa lên GitHub Pages. Base href lấy theo tên repo, nên
đổi tên repo thì đường dẫn trang tự đổi theo.

Lần đầu cần bật: *Settings → Pages → Source: GitHub Actions*.

## Cấu trúc

```
data-source/          nguồn từ vựng và các thì → sinh ra public/lessons/*.json
scripts/              sinh dữ liệu, kiểm tra dữ liệu, build cho Pages
src/app/core/         dữ liệu, model và store của từng khu; i18n/messages.ts chứa mọi chữ giao diện
src/app/features/     mỗi màn hình một thư mục
src/styles/           design token và style dùng chung
```

Angular 20 (standalone, signal, OnPush), không thư viện ngoài.
