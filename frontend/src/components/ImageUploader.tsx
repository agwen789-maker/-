import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  disabled: boolean;
}

export default function ImageUploader({
  onImageSelect,
  disabled,
}: ImageUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onImageSelect(acceptedFiles[0]);
      }
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/png": [".png"],
      "image/jpeg": [".jpg", ".jpeg"],
      "image/webp": [".webp"],
    },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
    disabled,
  });

  return (
    <div
      {...getRootProps()}
      className={`upload-zone ${isDragActive ? "drag-active" : ""} ${
        disabled ? "disabled" : ""
      }`}
    >
      <input {...getInputProps()} />
      <div className="upload-content">
        <span className="upload-icon">
          {isDragActive ? "📥" : "🖼️"}
        </span>
        {isDragActive ? (
          <p>松开以上传图片</p>
        ) : (
          <>
            <p>拖拽图片到此处，或点击选择</p>
            <span className="upload-hint">支持 JPG、PNG、WebP，最大 5MB</span>
          </>
        )}
      </div>
    </div>
  );
}
