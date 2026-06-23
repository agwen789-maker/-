interface ResultPreviewProps {
  image: string;
  style: string;
  onReset: () => void;
}

export default function ResultPreview({
  image,
  style,
  onReset,
}: ResultPreviewProps) {
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = `anime-style-${style}-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="result-preview">
      <h3>转换结果</h3>
      <div className="result-image-wrapper">
        <img src={image} alt={`${style} 风格转换结果`} />
      </div>
      <p className="result-style">风格：{style}</p>
      <div className="result-actions">
        <button className="btn btn-primary" onClick={handleDownload}>
          ⬇️ 下载图片
        </button>
        <button className="btn btn-secondary" onClick={onReset}>
          🔄 重新上传
        </button>
      </div>
    </div>
  );
}
