import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { fullName } from "../utils/helpers";
import ProfileIcon from "../Components/ProfileIcon";

const FrequentContacts = ({ contacts }) => {
  const favs = useMemo(() => {
    return contacts.filter(c => c.favorite && !c.trash);
  }, [contacts]);

  const grouped = useMemo(() => {
    const g = {};
    [...favs]
      .sort((a, b) => fullName(a).localeCompare(fullName(b)))
      .forEach(c => {
        const k = (c.last?.[0] || c.first?.[0] || "#").toUpperCase();
        (g[k] = g[k] || []).push(c);
      });
    return g;
  }, [favs]);

  if (!favs.length) {
    return (
      <div className="empty-screen">
        <i className="bi bi-star"></i>
        <h3>No frequently contacted</h3>
        <p>Mark contacts as favorite ⭐</p>
      </div>
    );
  }

  return (
    <div className="page-frequent">
      <div className="frequent-toolbar">
        <h1>Frequently Contacted</h1>
        <span style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>
          {favs.length} contacts
        </span>
        <button className="sort-button">
          <i className="bi bi-sort-alpha-down"></i> Name
        </button>
      </div>

      {Object.keys(grouped).sort().map(letter => (
        <div className="alphabet-section" key={letter}>
          <div className="alphabet-header">{letter}</div>

          {grouped[letter].map(c => (
            <Link to={`/contact/${c.id}`} key={c.id} className="contact-item">
              <ProfileIcon contact={c} />

              <div className="contact-info">
                <div className="contact-name">{fullName(c)}</div>
                <div className="contact-email">{c.email}</div>
              </div>

              <div className="contact-actions">
                <button className="icon-button" onClick={e => e.preventDefault()}>
                  <i className="bi bi-envelope"></i>
                </button>
                <button className="icon-button" onClick={e => e.preventDefault()}>
                  <i className="bi bi-telephone"></i>
                </button>
                <button className="icon-button" onClick={e => e.preventDefault()}>
                  <i className="bi bi-three-dots-vertical"></i>
                </button>
              </div>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};

export default FrequentContacts;
