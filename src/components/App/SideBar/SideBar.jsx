import "./SideBar.css";
import CurrentUserContext from "../contexts/CurrentUserContext";
import { useContext } from "react";

const SideBar = ({ onProfileChange, onLogout }) => {
  const currentUser = useContext(CurrentUserContext);

  return (
    <aside className="sidebar">
      <ul className="sidebar__nav">
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Designer ID #:</span> 19858-85
        </li>
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Name:</span> {currentUser?.name}
        </li>
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Email:</span>{" "}
          melissahyatt0924@gmail.com
        </li>
        <li className="sidebar__nav-item">
          <span className="sidebar__label">Phone:</span> (917)-556-6555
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
