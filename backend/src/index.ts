import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const HF_API_TOKEN = process.env.HF_API_TOKEN || "";

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Multer config for file uploads
const upload = multer({
  dest: path.join(__dirname, "../uploads/"),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (_req, file, cb) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("仅支持 JPG、PNG、WebP 格式的图片"));
    }
  },
});

// Style model mapping
interface StyleConfig {
  id: string;
  name: string;
  model: string;
  description: string;
}

const STYLES: StyleConfig[] = [
  {
    id: "ghibli",
    name: "宫崎骏风格",
    model: "huggan/AnimeGANv3_Hayao",
    description: "吉卜力工作室经典手绘风，温暖柔和的色调",
  },
  {
    id: "shinkai",
    name: "新海诚风格",
    model: "huggan/AnimeGANv3_Shinkai",
    description: "绚丽光影与细腻场景，高饱和度色彩",
  },
  {
    id: "portrait",
    name: "经典动漫风",
    model: "huggan/AnimeGANv3_Portrait",
    description: "通用二次元肖像风格，平滑线条与鲜明色彩",
  },
];

// GET /api/styles - return available styles
app.get("/api/styles", (_req, res) => {
  res.json(
    STYLES.map((s) => ({
      id: s.id,
      name: s.name,
      description: s.description,
    }))
  );
});

// POST /api/convert - convert image to anime style
app.post(
  "/api/convert",
  upload.single("image"),
  async (req, res): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({ error: "请上传图片" });
        return;
      }

      const styleId = req.body.style || "ghibli";
      const style = STYLES.find((s) => s.id === styleId);
      if (!style) {
        res.status(400).json({ error: "无效的风格选择" });
        return;
      }

      // Read the uploaded image as base64
      const imageBuffer = fs.readFileSync(req.file.path);
      const imageBase64 = imageBuffer.toString("base64");

      if (!HF_API_TOKEN || HF_API_TOKEN === "your_huggingface_token_here") {
        // Demo mode: return a mock response when no token is configured
        console.log("HF_API_TOKEN not configured, returning mock response");
        res.json({
          image: `data:${req.file.mimetype};base64,${imageBase64}`,
          style: style.name,
          note: "演示模式：请配置 HF_API_TOKEN 以启用真实模型转换",
        });
        return;
      }

      // Call HuggingFace Inference API
      const response = await axios.post(
        `https://api-inference.huggingface.co/models/${style.model}`,
        imageBuffer,
        {
          headers: {
            Authorization: `Bearer ${HF_API_TOKEN}`,
            "Content-Type": "application/octet-stream",
          },
          responseType: "arraybuffer",
          timeout: 60000,
        }
      );

      const resultBase64 = Buffer.from(response.data).toString("base64");
      const resultMime = response.headers["content-type"] || "image/png";

      // Clean up uploaded file
      fs.unlinkSync(req.file.path);

      res.json({
        image: `data:${resultMime};base64,${resultBase64}`,
        style: style.name,
      });
    } catch (error: any) {
      console.error("Conversion error:", error.message);
      // Clean up on error
      if (req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      res.status(500).json({
        error: "图片转换失败，请稍后重试",
        detail: error.message,
      });
    }
  }
);

app.listen(PORT, () => {
  console.log(`🎨 Anime Style Transfer API running on http://localhost:${PORT}`);
  console.log("可用风格:", STYLES.map((s) => `${s.id}: ${s.name}`).join(", "));
});
