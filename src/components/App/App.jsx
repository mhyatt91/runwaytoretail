import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
import { defaultPrototypes } from "../../utils/constants";
import { uploadImage, getImages, deleteImage } from "../../utils/api";
import "./App.css";
import Header from "./Header/Header";
import Main from "./Main/Main";
import SideBar from "./SideBar/SideBar";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import Profile from "./Profile/Profile";
import UploadItem from "./UploadItem/UploadItem";
import LoginPage from "./LoginPage/LoginPage";
import CurrentUserContext from "./contexts/CurrentUserContext";

function App() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("jwt")),
  );
  const [currentUser, setCurrentUser] = useState({});
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});
  const [uploadedImages, setUploadedImages] = useState([]);

  useEffect(() => {
    if (!isLoggedIn) return;
    getImages().then(setUploadedImages).catch(console.error);
  }, [isLoggedIn]);

  const handleSignOut = () => {
    localStorage.removeItem("jwt");
    setIsLoggedIn(false);
    setCurrentUser({});
    setUploadedImages([]);
    navigate("/signin");
  };

  const handleLogin = ({ username, password }) => {
    if (!username || !password) return;
    localStorage.setItem("jwt", "temp-token");
    setIsLoggedIn(true);
    setCurrentUser({ name: "Missy Hyatt" });
    navigate("/upload");
  };

  const onUploadItem = async (file) => {
    const saved = await uploadImage(file);
    setUploadedImages((prev) => [...prev, saved]);
  };

  const handleDeleteImage = (id) => {
    const image = uploadedImages.find((img) => img.id === id);
    if (!image) return;
    deleteImage(image)
      .then(() => {
        setUploadedImages((prev) => prev.filter((img) => img.id !== id));
      })
      .catch(console.error);
  };

  // stub until profile updates are built
  const handleUpdateUser = ({ name, avatar }) => {
    console.log("Update user:", name, avatar);
  };

  const handleCardClick = (card) => {
    setActiveModal("preview");
    setSelectedCard(card);
  };

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <div className="page__content">
          <Header isLoggedIn={isLoggedIn} />
          <div className="page__info">
            <Routes>
              <Route
                path="/signin"
                element={
                  isLoggedIn ? (
                    <Navigate to="/upload" replace />
                  ) : (
                    <LoginPage onLogin={handleLogin} />
                  )
                }
              />
              <Route
                path="/"
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <Main
                      images={uploadedImages}
                      onDeleteImage={handleDeleteImage}
                    />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/upload"
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <UploadItem
                      onUploadItem={onUploadItem}
                      onUpdateUser={handleUpdateUser}
                    />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/profile"
                element={
                  <ProtectedRoute isLoggedIn={isLoggedIn}>
                    <Profile
                      onCardClick={handleCardClick}
                      defaultPrototypes={defaultPrototypes}
                      onProfileChange={() => setActiveModal("edit")}
                      onLogout={handleSignOut}
                    />
                  </ProtectedRoute>
                }
              />
            </Routes>

            {isLoggedIn && (
              <SideBar
                onProfileChange={() => setActiveModal("edit")}
                onLogout={handleSignOut}
              />
            )}
          </div>
        </div>
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
