import { Link } from "react-router-dom";
import contactImg from "../assets/contact-img.png";

const HeaderBar = ({ q, setQ, setOpenSidebar }) => {
  return (
    <div className="header-bar">

      <button
        className="icon-button menu-button"
        onClick={() => setOpenSidebar(prev => !prev)}
      >
        <i className="bi bi-list"></i>
      </button>

      <Link
        to="/"
        className="app-logo"
        style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', gap: 8 }}
      >
        <img src={contactImg} alt="Contacts" style={{ height: 32, objectFit: "contain" }} />
        <span>Contacts</span>
      </Link>

      <div className="search-container">
        <i className="bi bi-search"></i>
        <input
          className="search-input-field"
          placeholder="Search"
          value={q}
          onChange={e => setQ(e.target.value)}
        />
      </div>

      <div className="header-actions">
        <button className="icon-button"><i className="bi bi-question-circle"></i></button>
        <button className="icon-button"><i className="bi bi-gear"></i></button>
        <button className="icon-button"><i className="bi bi-grid-3x3-gap"></i></button>
        <button className="profile-button">Devan</button>
      </div>
    </div>
  );
};

export default HeaderBar;
