import { useEffect, useState } from "react";
import { Routes, Route, useNavigate, Navigate } from "react-router-dom";
import { defaultPrototypes } from "../../utils/constants";
import { uploadImage, getImages, deleteImage } from "../../utils/api";
import {
  registerUser,
  authenticateUser,
  saveSession,
  clearSession,
  getSessionUser,
} from "../../utils/auth";
import "./App.css";
import Header from "./Header/Header";
import Main from "./Main/Main";
import SideBar from "./SideBar/SideBar";
import ProtectedRoute from "./ProtectedRoute/ProtectedRoute";
import Profile from "./Profile/Profile";
import UploadItem from "./UploadItem/UploadItem";
import LoginPage from "./LoginPage/LoginPage";
import SignupModal from "./SignUpModal/SignUpModal";
import CurrentUserContext from "../../contexts/CurrentUserContext";

function App() {
  const navigate = useNavigate();

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("jwt")),
  );
  const [currentUser, setCurrentUser] = useState(getSessionUser()); // CHANGED (2): restores user on refresh
  const [activeModal, setActiveModal] = useState("");
  const [selectedCard, setSelectedCard] = useState({});
  const [uploadedImages, setUploadedImages] = useState([]);
  const [loginError, setLoginError] = useState(""); // NEW (3)
  const [signupError, setSignupError] = useState(""); // NEW (3)

  useEffect(() => {
    if (!isLoggedIn) return;
    getImages().then(setUploadedImages).catch(console.error);
  }, [isLoggedIn]);

  const closeModal = () => {
    setActiveModal("");
    setSignupError("");
  };

  const handleSignOut = () => {
    clearSession();
    setIsLoggedIn(false);
    setCurrentUser({});
    setUploadedImages([]);
    navigate("/signin");
  };

  const handleLogin = (values) => {
    // was ({ username, password })
    console.log("login fields:", Object.keys(values));
    console.log("saved account:", Boolean(localStorage.getItem("users")));

    const { username, password } = values; // add this
    try {
      const user = authenticateUser({ username, password });
      saveSession(user);
      setCurrentUser(user);
      setIsLoggedIn(true);
      setLoginError("");
      navigate("/upload");
    } catch (err) {
      console.log("login error:", err.message);
      setLoginError(err.message);
    }
  };

  const handleSignup = (values, resetForm) => {
    try {
      const user = registerUser(values);
      saveSession(user);
      setCurrentUser(user);
      setIsLoggedIn(true);
      resetForm();
      closeModal();
      navigate("/upload");
    } catch (err) {
      setSignupError(err.message);
    }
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
                    <LoginPage
                      onLogin={handleLogin}
                      onSignUpClick={() => setActiveModal("signup")}
                      errorMessage={loginError} // NEW (7)
                    />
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

        <SignupModal
          isOpen={activeModal === "signup"}
          onSignup={handleSignup}
          onClose={closeModal}
          errorMessage={signupError} // NEW (7)
        />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
