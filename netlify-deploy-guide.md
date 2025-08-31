# 🚀 Hướng dẫn Deploy FSL Callback Server lên Netlify

## ⚠️ **Lưu ý quan trọng:**
Server hiện tại đã được **chuyển đổi** để hoạt động với **Netlify Functions** thay vì Express server.

## 📁 **Cấu trúc mới:**
```
TestFSL/
├── netlify/
│   ├── functions/
│   │   ├── fslCallback.js    # FSL Callback API
│   │   └── health.js         # Health check API
├── public/
│   └── index.html            # Landing page
├── netlify.toml              # Netlify config
└── package.json
```

## 🔧 **Setup cho Netlify:**

### **Bước 1: Cài đặt Netlify CLI**
```bash
npm install -g netlify-cli
```

### **Bước 2: Login vào Netlify**
```bash
netlify login
```

### **Bước 3: Deploy**
```bash
# Deploy lên production
netlify deploy --prod

# Hoặc deploy preview trước
netlify deploy
```

## 🌐 **Cách hoạt động:**

1. **Netlify Functions** xử lý API requests
2. **`/api/app/fslCallback`** → `netlify/functions/fslCallback.js`
3. **`/health`** → `netlify/functions/health.js`
4. **Static files** được serve từ `public/` folder

## 📡 **API Endpoints:**

### **FSL Callback:**
```
GET https://your-site.netlify.app/api/app/fslCallback
```

**Response:**
```json
{
  "code": 0,
  "data": {
    "redirectUrl": "https://your-site.netlify.app"
  }
}
```

### **Health Check:**
```
GET https://your-site.netlify.app/health
```

## ⚙️ **Environment Variables:**

Trong Netlify Dashboard:
1. **Site settings** → **Environment variables**
2. Thêm `DEPLOYED_DOMAIN` = `https://your-site.netlify.app`

## 🧪 **Test locally:**

```bash
# Chạy Netlify dev server
npm run dev:netlify

# Hoặc
netlify dev
```

## 🔄 **Redeploy:**

Mỗi khi push code lên GitHub:
1. Kết nối repo với Netlify
2. Netlify sẽ tự động deploy
3. Hoặc manual: `netlify deploy --prod`

## 📊 **Monitoring:**

- **Netlify Dashboard** → **Functions** → Xem logs
- **Site Analytics** → Traffic và performance
- **Function Logs** → API call logs

## 🆚 **So sánh với Vercel:**

| Feature | Netlify | Vercel |
|---------|---------|---------|
| **Free Tier** | ✅ 125k requests/month | ✅ 100k requests/month |
| **Functions** | ✅ Serverless | ✅ Serverless |
| **Deploy Speed** | ⚡ Fast | ⚡ Very Fast |
| **Git Integration** | ✅ Auto-deploy | ✅ Auto-deploy |

## 🎯 **Kết quả:**

Sau khi deploy, bạn sẽ có:
- ✅ **Working API endpoint** tại `/api/app/fslCallback`
- ✅ **HTTPS** tự động
- ✅ **Global CDN**
- ✅ **Auto-scaling**
- ✅ **Function logs** và monitoring

## 🚨 **Troubleshooting:**

### **Function không hoạt động:**
1. Kiểm tra `netlify.toml` config
2. Đảm bảo functions folder đúng cấu trúc
3. Check Netlify function logs

### **CORS issues:**
Functions đã được cấu hình CORS headers. Nếu vẫn lỗi, kiểm tra:
- Origin của request
- Browser console errors

### **Environment variables:**
1. Set trong Netlify Dashboard
2. Redeploy sau khi thay đổi
3. Kiểm tra function logs
