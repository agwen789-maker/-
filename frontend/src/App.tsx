import { useState, useEffect, useCallback } from "react";
import { fetchStyles, convertImage } from "./api";
import type { Style } from "./types";
import ImageUploader from "./components/ImageUploader";
import StyleSelector from "./components/StyleSelector";
import ResultPreview from "./components/ResultPreview";
import "./App.css";

export default function App() {
  const [styles, setStyles] = useState<Style[]>([]);
  const [selectedStyle, setSelectedStyle] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [resultImage, setResultImage] = useState("");
  const [resultStyle, setResultStyle] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load available styles on mount
  useEffect(() => {
    fetchStyles()
      .then((data) => {
        setStyles(data);
        if (data.length > 0) setSelectedStyle(data[0].id);
      })
      .catch(() => {
        // Fallback styles if backend is not running
        const fallback: Style[] = [
          {
            id: "ghibli",
            name: "宫崎骏风格",
            description: "吉卜力工作室经典手绘风，温暖柔和的色调",
          },
          {
            id: "shinkai",
            name: "新海诚风格",
            description: "绚丽光影与细腻场景，高饱和度色彩",
          },
          {
            id: "portrait",
            name: "经典动漫风",
            description: "通用二次元肖像风格，平滑线条与鲜明色彩",
          },
        ];
        setStyles(fallback);
        setSelectedStyle(fallback[0].id);
      });
  }, []);

  // Clean up preview URL when file changes
  const handleImageSelect = useCallback((file: File) => {
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setResultImage("");
    setResultStyle("");
    setError("");
  }, []);

  const handleConvert = async () => {
    if (!selectedFile) return;
    setLoading(true);
    setError("");

    try {
      const result = await convertImage(selectedFile, selectedStyle);
      setResultImage(result.image);
      setResultStyle(result.style);
    } catch (err: any) {
      setError(
        err.response?.data?.error ||
          err.message ||
          "转换失败，请检查后端服务是否启动"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    setResultImage("");
    setResultStyle("");
    setError("");
  };

  const showResult = resultImage && !loading;

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌸 动漫风格转换</h1>
        <p>将你的照片一键转换为动漫风格</p>
      </header>

      <main className="app-main">
        {!showResult ? (
          <>
            <section className="upload-section">
              <ImageUploader
                onImageSelect={handleImageSelect}
                disabled={loading}
              />
              {previewUrl && (
                <div className="preview-container">
                  <h3>原始图片</h3>
                  <img
                    src={previewUrl}
                    alt="原始图片预览"
                    className="preview-image"
                  />
                </div>
              )}
            </section>

            <StyleSelector
              styles={styles}
              selected={selectedStyle}
              onSelect={setSelectedStyle}
              disabled={loading}
            />

            {error && <div className="error-message">⚠️ {error}</div>}

            <button
              className="btn btn-convert"
              onClick={handleConvert}
              disabled={!selectedFile || loading}
            >
              {loading ? (
                <span className="loading-spinner">
                  <span className="spinner" /> 转换中...
                </span>
              ) : (
                "✨ 开始转换"
              )}
            </button>
          </>
        ) : (
          <ResultPreview
            image={resultImage}
            style={resultStyle}
            onReset={handleReset}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>
          后端使用 HuggingFace Inference API · 支持宫崎骏 / 新海诚 / 经典动漫三种风格
        </p>
      </footer>
    </div>
  );
}
