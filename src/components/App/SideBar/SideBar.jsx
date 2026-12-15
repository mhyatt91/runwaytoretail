import "./SideBar.css";
import CurrentUserContext from "../../../contexts/CurrentUserContext";
import { useContext } from "react";

const SideBar = ({ onProfileChange, onLogout }) => {
  const currentUser = useContext(CurrentUserContext);

  return (
    <aside className="sidebar">
      <ul className="sidebar__nav">
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Designer ID #:</span>{" "}
          {currentUser?.designerId}
        </li>
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Name:</span> {currentUser?.name}
        </li>
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Email:</span> {currentUser?.email}
        </li>
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Phone:</span> {currentUser?.phone}
        </li>

        <li className="sidebar__nav-item sidebar__logout">
          <button className="sidebar__logout-btn" onClick={onLogout}>
            Log out
          </button>
        </li>
      </ul>
    </aside>
  );
};

export default SideBar;
