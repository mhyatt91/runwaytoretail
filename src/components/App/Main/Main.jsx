import "./Main.css";
import UploadedImagePage from "../UploadedImagePage/UploadedImagePage";
// import { getImages } from "../../../utils/api"; // re-enable when the API is ready

function Main({ images = [], onDeleteImage }) {
  return (
    <main>
      <UploadedImagePage images={images} onDeleteImage={onDeleteImage} />
    </main>
  );
}

export default Main;
