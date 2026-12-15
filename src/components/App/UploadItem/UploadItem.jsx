import { useEffect, useRef, useState } from "react";
import "./UploadItem.css";

const UploadItem = ({ onUploadItem }) => {
  const fileInputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");

  // build a preview URL whenever the file changes, and clean it up afterward
  useEffect(() => {
    if (!file) {
      setPreviewUrl("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // close the modal with the Escape key
  useEffect(() => {
    if (!isPreviewOpen) return;
    const handleEsc = (e) => e.key === "Escape" && setIsPreviewOpen(false);
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isPreviewOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!file) return;
    setError("");
    setIsPreviewOpen(true);
  };

  const handleConfirm = async () => {
    setIsUploading(true);
    setError("");
    try {
      await onUploadItem(file);
      setIsPreviewOpen(false);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error("Upload failed:", err);
      setError("Upload failed. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <section className="upload">
      <h1 className="upload__title">Upload Prototypes</h1>
      <p className="upload__subtitle">
        Upload prototypes and/or shot images of your designs.
      </p>

      <form className="upload__form" onSubmit={handleSubmit}>
        <div
          className="upload__dropzone"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            setFile(e.dataTransfer.files[0]);
          }}
        >
          <p className="upload__text">Upload prototypes and/or shot images</p>
          <button
            type="button"
            className="upload__choose-btn"
            onClick={() => fileInputRef.current.click()}
          >
            Choose File
          </button>
          <p className="upload__hint">
            {file ? file.name : "or drag and drop files here"}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setFile(e.target.files[0])}
          />
        </div>

        <button type="submit" className="upload__submit-btn">
          Upload
        </button>
      </form>

      {isPreviewOpen && (
        <div className="upload-modal" onClick={() => setIsPreviewOpen(false)}>
          <div
            className="upload-modal__content"
            role="dialog"
            aria-modal="true"
            aria-label="Image preview"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="upload-modal__title">Preview</h2>
            <div className="upload-modal__thumb">
              <img
                className="upload-modal__img"
                src={previewUrl}
                alt={file?.name}
              />
            </div>
            <p className="upload-modal__name">{file?.name}</p>
            {error && <p className="upload-modal__error">{error}</p>}
            <div className="upload-modal__actions">
              <button
                type="button"
                className="upload-modal__cancel-btn"
                onClick={() => setIsPreviewOpen(false)}
                disabled={isUploading}
              >
                Cancel
              </button>
              <button
                type="button"
                className="upload-modal__confirm-btn"
                onClick={handleConfirm}
                disabled={isUploading}
              >
                {isUploading ? "Uploading..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default UploadItem;
