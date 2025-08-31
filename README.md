# FSL Callback Server

Một server đơn giản để xử lý FSL callback API endpoint, có thể deploy lên Vercel hoặc các platform khác.

## Tính năng

- **FSL Callback Endpoint**: `GET /api/app/fslCallback`
- **Response Format**: Trả về JSON với redirectUrl
- **CORS Support**: Hỗ trợ cross-origin requests
- **Health Check**: Endpoint kiểm tra trạng thái server
- **Logging**: Ghi log tất cả requests

## API Endpoints

### FSL Callback
```
GET /api/app/fslCallback
```

**Response:**
```json
{
  "code": 0,
  "data": {
    "redirectUrl": "https://your-domain.vercel.app"
  }
}
```

### Health Check
```
GET /health
```

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

## Cài đặt

1. **Clone repository:**
```bash
git clone <your-repo-url>
cd TestFSL
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Tạo file .env từ env.example:**
```bash
cp env.example .env
```

4. **Chỉnh sửa .env file:**
```env
DEPLOYED_DOMAIN=https://your-actual-domain.vercel.app
```

## Chạy locally

```bash
# Development mode với auto-reload
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## Deploy lên Vercel

### Cách 1: Sử dụng Vercel CLI

1. **Cài đặt Vercel CLI:**
```bash
npm i -g vercel
```

2. **Login vào Vercel:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel --prod
```

### Cách 2: Deploy qua GitHub

1. **Push code lên GitHub**
2. **Kết nối repository với Vercel**
3. **Vercel sẽ tự động deploy mỗi khi push**

### Cách 3: Deploy trực tiếp từ Vercel Dashboard

1. Truy cập [vercel.com](https://vercel.com)
2. Tạo project mới
3. Import code từ GitHub
4. Deploy

## Cấu hình Domain

Sau khi deploy, cập nhật `DEPLOYED_DOMAIN` trong Vercel environment variables:

1. Vào Vercel Dashboard
2. Chọn project
3. Settings → Environment Variables
4. Thêm `DEPLOYED_DOMAIN` với giá trị domain thực tế

## Testing

### Test locally:
```bash
curl http://localhost:3000/api/app/fslCallback
```

### Test deployed endpoint:
```bash
curl https://your-domain.vercel.app/api/app/fslCallback
```

## Cấu trúc Project

```
TestFSL/
├── server.js          # Main server file
├── package.json       # Dependencies và scripts
├── vercel.json        # Vercel configuration
├── env.example        # Environment variables template
└── README.md          # Documentation
```

## Troubleshooting

### Port đã được sử dụng
```bash
# Kiểm tra process đang sử dụng port
lsof -i :3000

# Kill process
kill -9 <PID>
```

### CORS issues
Server đã được cấu hình CORS để cho phép tất cả origins. Nếu cần hạn chế, chỉnh sửa trong `server.js`.

### Environment variables không load
Đảm bảo file `.env` tồn tại và có định dạng đúng.

## Support

Nếu gặp vấn đề, kiểm tra:
1. Console logs
2. Vercel deployment logs
3. Environment variables
4. Network connectivity
