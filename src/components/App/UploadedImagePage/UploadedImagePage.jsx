import "./UploadedImagePage.css";

function UploadedImagePage({ images = [], onDeleteImage }) {
  return (
    <section className="uploaded-image-page">
      <h2 className="uploaded-image-page__title">Uploaded Images</h2>

      {images.length === 0 ? (
        <p className="uploaded-image-page__empty">No images uploaded yet.</p>
      ) : (
        <ul className="uploaded-image-page__grid">
          {images.map((img) => (
            <li key={img.id} className="uploaded-image-page__card">
              <div className="uploaded-image-page__frame">
                <img
                  className="uploaded-image-page__img"
                  src={img.url}
                  alt={img.name}
                />
                <button
                  type="button"
                  className="uploaded-image-page__delete-btn"
                  onClick={() => onDeleteImage(img.id)}
                  aria-label={`Delete ${img.name}`}
                >
                  <svg
                    className="uploaded-image-page__delete-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="3 6 5 6 21 6" />
                    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                    <path d="M10 11v6" />
                    <path d="M14 11v6" />
                    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                  </svg>
                </button>
              </div>
              <p className="uploaded-image-page__name">{img.name}</p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default UploadedImagePage;
