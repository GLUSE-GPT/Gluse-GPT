# GLUSE GPT LITE

Phiên bản tối giản của GLUSE GPT: React + Vite ở frontend, một Netlify Function ở backend và một nhà cung cấp AI là OpenRouter. Không cần Firebase, database, đăng nhập hay CAPTCHA.

## Có gì trong bản Lite?

- Giao diện Dark Premium, responsive.
- Chat AI thật qua OpenRouter, phản hồi streaming.
- FAST / PRO / MAX (điều chỉnh cách AI trả lời; không tự tạo thêm năng lực cho model).
- Có thể nhập model ID OpenRouter riêng trong Cài đặt.
- Lịch sử chat lưu cục bộ bằng LocalStorage.
- Đính kèm tối đa 5 tệp văn bản/code, tối đa 500 KB mỗi tệp.
- Markdown, bảng và code highlighting.
- Sao chép/tải code, xuất code trong hội thoại thành ZIP.
- Xuất lịch sử chat JSON.
- API key chỉ nằm ở backend Netlify.

## Yêu cầu

- Node.js 20 trở lên (khuyến nghị).
- Tài khoản OpenRouter và API key.
- Tài khoản GitHub và Netlify để deploy.

## Chạy trên máy

1. Giải nén source.
2. Mở terminal trong thư mục dự án.
3. Cài dependency:

   ```bash
   npm install
   ```

4. Tạo file `.env` từ `.env.example` và điền `OPENROUTER_API_KEY`.
5. Chạy giao diện Vite:

   ```bash
   npm run dev
   ```

Lưu ý: Vite dev server không tự chạy Netlify Functions. Để test chat end-to-end trên máy, cài Netlify CLI (`npm install -g netlify-cli`) rồi chạy `netlify dev` sau khi đã có `.env`.

## Deploy GitHub + Netlify

1. Tạo repository GitHub mới.
2. Upload toàn bộ nội dung thư mục GLUSE GPT Lite lên repository. Không upload `.env`.
3. Vào Netlify, chọn **Add new site → Import an existing project**.
4. Kết nối GitHub và chọn repository.
5. Netlify sẽ đọc `netlify.toml`: build command `npm run build`, publish directory `dist`, functions directory `netlify/functions`.
6. Trong **Site configuration → Environment variables**, thêm:
   - `OPENROUTER_API_KEY` = API key lấy từ OpenRouter.
   - `OPENROUTER_MODEL` = `openrouter/free` (tuỳ chọn; có thể thay bằng model ID được tài khoản OpenRouter hỗ trợ).
   - `URL` = URL website Netlify (tuỳ chọn).
7. Deploy hoặc trigger deploy lại sau khi thêm biến môi trường.

## Lấy OpenRouter API key

1. Tạo tài khoản tại https://openrouter.ai/.
2. Mở trang Keys trong tài khoản.
3. Tạo key mới, sao chép và lưu an toàn.
4. Dán key vào biến môi trường `OPENROUTER_API_KEY` trên Netlify. Không đưa key vào source code, frontend hoặc GitHub.
5. Kiểm tra trạng thái credit/usage và quyền truy cập model. Model miễn phí có thể thay đổi, giới hạn và không được đảm bảo luôn khả dụng.

## Biến môi trường

| Tên | Bắt buộc | Mô tả |
|---|---|---|
| `OPENROUTER_API_KEY` | Có | Secret key backend |
| `OPENROUTER_MODEL` | Không | Model mặc định, mặc định `openrouter/free` |
| `URL` | Không | URL website gửi trong header OpenRouter |

## Scripts

- `npm run dev`: chạy Vite frontend.
- `npm run check`: kiểm tra cú pháp JavaScript backend/client service.
- `npm run build`: build frontend production.
- `netlify dev`: chạy local với Netlify Functions (sau khi cài Netlify CLI).

## Giới hạn cần biết

- Không có tài khoản người dùng hoặc đồng bộ đa thiết bị. Lịch sử nằm trong LocalStorage của trình duyệt hiện tại; xoá dữ liệu trình duyệt có thể làm mất lịch sử.
- File được đọc ở trình duyệt và gửi phần text tới AI; không hỗ trợ PDF, DOCX, ảnh hoặc OCR ở bản Lite.
- ZIP hiện đóng gói các code block được AI trả lời; người dùng cần kiểm tra lại cấu trúc và nội dung trước khi chạy.
- Giới hạn tốc độ trong Netlify Function là best-effort theo instance, không thay thế dịch vụ rate-limit phân tán chuyên dụng.
- Chất lượng, giá và khả năng dùng model phụ thuộc OpenRouter/model được chọn. Không có gói API miễn phí vô hạn.
- Chưa thể xác minh gọi AI trực tuyến nếu chưa có API key hợp lệ.

## Bảo mật

- Không commit `.env`.
- Chỉ đặt API key trong Netlify Environment Variables.
- Không đặt secret có tiền tố `VITE_`.
- Không công khai API key trong ảnh chụp màn hình hoặc log.
