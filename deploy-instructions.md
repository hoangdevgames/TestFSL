# Hướng dẫn Deploy FSL Callback Server

## Bước 1: Chuẩn bị

1. **Đảm bảo đã cài đặt Node.js** (version 16+)
2. **Đảm bảo đã cài đặt Git**

## Bước 2: Cài đặt dependencies

```bash
cd TestFSL
npm install
```

## Bước 3: Test locally

```bash
# Tạo file .env
cp env.example .env

# Chỉnh sửa .env file với domain thực tế
# DEPLOYED_DOMAIN=https://your-domain.vercel.app

# Chạy server
npm run dev
```

Test endpoint: `http://localhost:3000/api/app/fslCallback`

## Bước 4: Deploy lên Vercel

### Cách 1: Sử dụng Vercel CLI (Khuyến nghị)

```bash
# Cài đặt Vercel CLI
npm i -g vercel

# Login vào Vercel
vercel login

# Deploy
vercel --prod
```

### Cách 2: Deploy qua GitHub

1. **Push code lên GitHub:**
```bash
git add .
git commit -m "Initial commit: FSL Callback Server"
git push origin main
```

2. **Kết nối với Vercel:**
   - Truy cập [vercel.com](https://vercel.com)
   - Tạo account mới hoặc login
   - Click "New Project"
   - Import từ GitHub repository
   - Deploy

## Bước 5: Cấu hình Environment Variables

1. **Vào Vercel Dashboard**
2. **Chọn project vừa tạo**
3. **Settings → Environment Variables**
4. **Thêm biến:**
   - Name: `DEPLOYED_DOMAIN`
   - Value: `https://your-project.vercel.app` (hoặc domain tùy chỉnh)
   - Environment: Production

## Bước 6: Test Deployed Server

```bash
# Test endpoint
curl https://your-project.vercel.app/api/app/fslCallback

# Expected response:
{
  "code": 0,
  "data": {
    "redirectUrl": "https://your-project.vercel.app"
  }
}
```

## Bước 7: Sử dụng trong ứng dụng

Thay thế `<deployed_domain>` trong code của bạn bằng domain thực tế:

```javascript
// Ví dụ: https://your-project.vercel.app/api/app/fslCallback
const fslCallbackUrl = 'https://your-project.vercel.app/api/app/fslCallback';
```

## Troubleshooting

### Lỗi "Module not found"
```bash
npm install
```

### Lỗi CORS
Server đã được cấu hình CORS. Nếu vẫn lỗi, kiểm tra:
- Origin của request
- Headers được gửi

### Environment variables không load
1. Kiểm tra Vercel Dashboard → Environment Variables
2. Redeploy project
3. Đảm bảo biến được set cho Production environment

### Domain không đúng
1. Cập nhật `DEPLOYED_DOMAIN` trong Vercel
2. Redeploy project
3. Kiểm tra response của endpoint

## Monitoring

- **Vercel Dashboard**: Xem logs và performance
- **Health Check**: `/health` endpoint để kiểm tra trạng thái
- **Console Logs**: Tất cả requests được log với timestamp

## Security Notes

- Server cho phép tất cả origins (CORS: *)
- Nếu cần hạn chế, chỉnh sửa trong `server.js`
- Không lưu trữ sensitive data
- Sử dụng HTTPS (Vercel tự động cung cấp)
