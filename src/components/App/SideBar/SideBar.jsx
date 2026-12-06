import "./SideBar.css";
import avatar from "../../../assets/Profile.png";
import CurrentUserContext from "../contexts/CurrentUserContext";
import { useContext } from "react";

const SideBar = ({ onProfileChange, onLogout }) => {
  const currentUser = useContext(CurrentUserContext);
  return (
    <aside className="sidebar">
      <div className="sidebar__profile">
        <p className="sidebar__user_id">{currentUser?.name}</p>
        <p className="sidebar__username">{currentUser?.name}</p>
        <p className="sidebar__email">{currentUser?.name}</p>
        <p className="sidebar__telephone">{currentUser?.name}</p>
      </div>
      <ul className="sidebar__nav">
        <li className="sidebar__nav-item">
          <button className="sidebar__nav-item" onClick={onProfileChange}>
            Designer ID #:
          </button>
        </li>
        <li className="sidebar__nav-item">
          <button className="sidebar__nav-item" onClick={onLogout}>
            Name:
          </button>
        </li>
        <li className="sidebar__nav-item">
          <button className="sidebar__nav-item" onClick={onProfileChange}>
            Email:
          </button>
        </li>
        <li className="sidebar__nav-item">
          <button className="sidebar__nav-item" onClick={onLogout}>
            Phone:
          </button>
        </li>
        <li className="sidebar__nav-item">
          <button className="sidebar__nav-item" onClick={onProfileChange}>
            Edit Profile
          </button>
        </li>
        <li className="sidebar__nav-item">
          <button className="sidebar__nav-item" onClick={onLogout}>
            Log out
          </button>
        </li>
      </ul>
    </aside>
  );
};

export default SideBar;
