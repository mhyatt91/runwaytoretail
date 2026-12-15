import "./Header.css";
import { useNavigate } from "react-router-dom";
import logo from "../../../assets/Logo.png";
import avatar from "../../../assets/Profile.png";

function Header() {
  const navigate = useNavigate();

  return (
    <header className="header">
      <img className="header__logo" src={logo} alt="Runway to Retail" />
      <button className="header__home-btn" onClick={() => navigate("/upload")}>
        Home
      </button>
      <button className="header__images-btn" onClick={() => navigate("/")}>
        Images
      </button>
      <div className="header__user-container">
        <p className="header__username">Missy Hyatt</p>
        <img src={avatar} alt="Missy Hyatt" className="header__avatar" />
      </div>
    </header>
  );
}

export default Header;
