# ANHDEPZAI AI CHAT — GitHub Pages + Vercel API

## Quan trọng
GitHub Pages chỉ host HTML/CSS/JS tĩnh, không chạy được API backend và không thể giữ bí mật API key. Project này dùng:
- GitHub Pages: website giao diện.
- Vercel: API backend `/api/chat`, giữ OPENAI_API_KEY ở biến môi trường.

## 1. Đưa website lên GitHub Pages
1. Tạo repository mới trên GitHub, ví dụ `anhdepzai-ai-chat`.
2. Upload `index.html`, `style.css`, `app.js` và các file khác ở thư mục gốc (có thể upload cả thư mục `api`).
3. Vào **Settings → Pages**.
4. Ở **Build and deployment**, chọn **Deploy from a branch**.
5. Chọn branch `main`, folder `/ (root)`, bấm Save.
6. Chờ GitHub Pages xuất bản website.

## 2. Deploy backend lên Vercel
1. Đăng nhập Vercel và chọn Add New → Project.
2. Import cùng repository GitHub.
3. Trong Project Settings → Environment Variables, thêm:
   - `OPENAI_API_KEY` = API key mới của bạn
   - `OPENAI_MODEL` = model mà API project của bạn được phép sử dụng
4. Deploy project. Backend endpoint sẽ có dạng `https://TEN-DU-AN.vercel.app/api/chat`.
5. Không đưa API key vào GitHub, HTML, CSS hoặc JavaScript. Chỉ nhập trong Environment Variables của Vercel.

## 3. Kết nối website với backend
Mở `app.js`, tìm dòng:
```js
const API_URL = "https://YOUR-VERCEL-PROJECT.vercel.app/api/chat";
```
Thay bằng URL Vercel thực tế của bạn, ví dụ:
```js
const API_URL = "https://ten-du-an.vercel.app/api/chat";
```
Commit thay đổi lên GitHub. GitHub Pages sẽ cập nhật website sau khi build xong.

## 4. Kiểm tra
Mở website GitHub Pages, gửi một tin nhắn thử. Nếu lỗi:
- Kiểm tra API_URL.
- Kiểm tra OPENAI_API_KEY trong Vercel.
- Kiểm tra OPENAI_MODEL có được API project cho phép dùng không.
- Kiểm tra billing/usage của API. ChatGPT subscription và API billing là hai dịch vụ riêng.

Lịch sử chat được lưu trên trình duyệt của người dùng bằng localStorage; không tự đồng bộ giữa các thiết bị.
