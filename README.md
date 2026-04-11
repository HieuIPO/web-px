# 🏛️ Website Quảng bá Phường/Xã

<p align="center">
  Nền tảng số hóa thông tin địa phương, giúp quảng bá hình ảnh, tin tức và dịch vụ của Phường/Xã đến cộng đồng theo cách trực quan, thân thiện và dễ sử dụng.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-HTML5%20%7C%20CSS3%20%7C%20JavaScript%20ES6%2B-blue" alt="Frontend" />
  <img src="https://img.shields.io/badge/UI-Responsive%20%26%20User--Friendly-success" alt="UI UX" />
  <img src="https://img.shields.io/badge/Version%20Control-Git%20%26%20GitHub-black" alt="Git" />
  <img src="https://img.shields.io/badge/Role-Team%20Leader%20%26%20Frontend%20Developer-orange" alt="Role" />
</p>

## 📌 Giới thiệu dự án

**Website Quảng bá Phường/Xã** là dự án được xây dựng với mục tiêu số hóa và lan tỏa thông tin địa phương đến người dân một cách hiện đại, dễ tiếp cận và gần gũi hơn.  
Dự án tập trung vào trải nghiệm người dùng, khả năng trình bày nội dung rõ ràng, hỗ trợ quảng bá hình ảnh, tin tức, hoạt động cộng đồng và các thông tin hữu ích của tổ chức Phường/Xã trên môi trường số.

## ✨ Tính năng nổi bật

- Giao diện hiện đại, bố cục trực quan, ưu tiên trải nghiệm đọc và tra cứu thông tin.
- Thiết kế responsive, tối ưu hiển thị trên desktop, tablet và mobile.
- Trang chủ truyền tải nhanh các nội dung trọng tâm như banner, tin nổi bật và điểm nhấn địa phương.
- Hệ thống tin tức giúp cập nhật thông báo, hoạt động và bài viết cộng đồng một cách rõ ràng.
- Khu vực giới thiệu hỗ trợ quảng bá hình ảnh, lịch sử, đặc trưng văn hóa và thông tin địa phương.
- Trang dịch vụ hỗ trợ tra cứu và tiếp cận các thông tin hành chính thuận tiện hơn.
- Thư viện hình ảnh và video tăng tính trực quan, góp phần nâng cao hiệu quả truyền thông.
- Khu vực quản trị nội dung giúp quản lý bài viết, danh mục, media, người dùng và dữ liệu hệ thống.

## 🖼️ Ảnh giao diện

### Trang chủ
```md
![Trang chủ](https://placehold.co/1200x675?text=Trang+chu+Website+Quang+ba+Phuong%2FXa)
```![z7715343151002_133ae2e7690ef1cebf9c8c50b9ca986f](https://github.com/user-attachments/assets/5a8b0588-c7b0-4492-9a07-914ebf308d85)


### Trang tin tức
```md
![Trang tin tức](https://placehold.co/1200x675?text=Trang+tin+tuc)
```

### Trang dịch vụ
```md
![Trang dịch vụ](https://placehold.co/1200x675?text=Trang+dich+vu)
```

### Trang quản trị
```md
![Trang quản trị](https://placehold.co/1200x675?text=Trang+quan+tri)
```

## 🧰 Công nghệ sử dụng

### Nền tảng chính

- `HTML5`
- `CSS3`
- `JavaScript ES6+`
- `Git` và `GitHub`

### Công nghệ triển khai trong source code hiện tại

- `Next.js`
- `TypeScript`
- `Tailwind CSS`
- `ASP.NET Core 8`
- `Entity Framework Core`
- `SQL Server`
- `JWT Authentication`
- `Swagger`

## 🗂️ Cấu trúc thư mục

```bash
web-phuong-xa-dev/
├── frontend/    # Giao diện người dùng và khu vực quản trị
├── backend/     # API, xác thực, quản lý dữ liệu
├── database/    # Tệp SQL và dữ liệu phục vụ dự án
├── docs/        # Tài liệu, hình ảnh, tài nguyên mô tả
└── README.md
```

## 🚀 Hướng dẫn cài đặt

### 1. Clone dự án

```bash
git clone https://github.com/HieuIPO/web-px.git
cd web-px
```

### 2. Yêu cầu môi trường

- `Node.js` 20+
- `npm`
- `.NET SDK 8`
- `SQL Server` hoặc `Azure SQL`
- `Git`

### 3. Cấu hình backend

Mở file `backend/appsettings.Development.json` và cập nhật lại:

- `ConnectionStrings:DefaultConnection`
- `Jwt:Key`

Ví dụ:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=YOUR_DATABASE;User Id=YOUR_USERNAME;Password=YOUR_PASSWORD;TrustServerCertificate=True;"
  },
  "Jwt": {
    "Key": "CHANGE_ME_TO_A_STRONG_SECRET_KEY_AT_LEAST_32_CHARACTERS"
  }
}
```

### 4. Chạy backend

```bash
cd backend
dotnet restore
dotnet run
```

Nếu cần tạo database từ migration:

```bash
dotnet ef database update
```

Backend mặc định chạy tại:

```txt
https://localhost:7065
```

### 5. Chạy frontend

Mở terminal mới:

```bash
cd frontend
npm install
npm run dev
```

Frontend mặc định chạy tại:

```txt
http://localhost:3000
```

Trong môi trường production hoặc khi thay đổi domain API, có thể cấu hình thêm:

```bash
REMOTE_API_URL=https://localhost:7065/api
NEXT_PUBLIC_API_URL=https://localhost:7065/api
```

## 👨‍💼 Đội ngũ và Vai trò

### Vai trò của tôi

**Team Leader & Frontend Developer**

- Chịu trách nhiệm định hướng giao diện tổng thể và trải nghiệm người dùng cho toàn bộ hệ thống.
- Quản lý tiến độ, phân chia đầu việc và theo dõi chất lượng triển khai trong nhóm.
- Trực tiếp thiết kế, phát triển và hoàn thiện phần lớn giao diện Frontend cho website.

### Contributors

Bạn có thể bổ sung thành viên tại đây:

- `[Tên thành viên 1]` - `[Vai trò]`
- `[Tên thành viên 2]` - `[Vai trò]`
- `[Tên thành viên 3]` - `[Vai trò]`

## 🤖 Quá trình phát triển & Ứng dụng AI

Trong quá trình phát triển, nhóm đã chủ động ứng dụng các công cụ AI hỗ trợ lập trình như **Codex** và **Antigravity** để tăng tốc độ xây dựng giao diện, rà soát logic và tối ưu cấu trúc mã nguồn.  
Việc kết hợp AI vào workflow giúp nhóm cải thiện chất lượng **clean code**, rút ngắn thời gian xử lý các tác vụ lặp lại và tập trung hơn vào trải nghiệm người dùng cuối.

## 🌟 Giá trị dự án

Dự án không chỉ là một website giới thiệu thông tin địa phương, mà còn là một bước tiến trong việc đưa hình ảnh Phường/Xã đến gần hơn với cộng đồng thông qua nền tảng số. Đây cũng là sản phẩm thể hiện rõ năng lực tổ chức, tư duy UI/UX và khả năng triển khai Frontend trong môi trường dự án thực tế.

## 📬 Liên hệ

Nếu bạn đang xem dự án này với góc nhìn tuyển dụng hoặc hợp tác, phần README này có thể tiếp tục được mở rộng với:

- thông tin cá nhân
- demo link
- portfolio
- email hoặc LinkedIn

---

<p align="center">
  Được xây dựng với tinh thần số hóa địa phương, tối ưu trải nghiệm người dùng và hướng đến giá trị cộng đồng.
</p>
