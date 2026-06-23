# 🌸 Anime Style Transfer

将真实照片一键转换为动漫风格，支持三种风格选择。

## 技术栈

- **前端**: React + TypeScript + Vite
- **后端**: Node.js + Express + TypeScript
- **AI 模型**: HuggingFace Inference API（AnimeGAN 系列）

## 支持风格

| 风格 | 模型 | 描述 |
|------|------|------|
| 宫崎骏风格 | AnimeGANv3_Hayao | 吉卜力工作室经典手绘风 |
| 新海诚风格 | AnimeGANv3_Shinkai | 绚丽光影与高饱和度色彩 |
| 经典动漫风 | AnimeGANv3_Portrait | 通用二次元肖像风格 |

## 快速开始

### 1. 配置 HuggingFace Token

在 `backend/.env` 中填入你的 HuggingFace API Token：

```
HF_API_TOKEN=hf_your_token_here
```

> 免费获取 Token：https://huggingface.co/settings/tokens

### 2. 启动后端

```bash
cd backend
npm run dev
```

后端将在 http://localhost:3001 启动。

### 3. 启动前端

```bash
cd frontend
npm run dev
```

前端将在 http://localhost:5173 启动并自动打开浏览器。

## 目录结构

```
anime-style-transfer/
├── frontend/              # React + TypeScript 前端
│   ├── src/
│   │   ├── api.ts             # API 调用封装
│   │   ├── types.ts           # 类型定义
│   │   ├── components/
│   │   │   ├── ImageUploader.tsx   # 拖拽上传组件
│   │   │   ├── StyleSelector.tsx   # 风格选择组件
│   │   │   └── ResultPreview.tsx   # 结果预览与下载
│   │   ├── App.tsx            # 主应用组件
│   │   ├── App.css            # 组件样式
│   │   └── index.css          # 全局样式
│   └── vite.config.ts         # Vite 配置（含 API 代理）
├── backend/               # Node.js + Express 后端
│   ├── src/
│   │   └── index.ts           # Express 服务器 + API 路由
│   ├── uploads/               # 临时上传目录
│   └── .env                   # 环境变量（HF Token）
└── README.md
```

## 说明

- 未配置 HF_API_TOKEN 时，后端会运行在演示模式，返回原图作为结果
- 图片上传限制 5MB，支持 JPG、PNG、WebP 格式
- HuggingFace 模型首次调用可能需要几十秒加载
