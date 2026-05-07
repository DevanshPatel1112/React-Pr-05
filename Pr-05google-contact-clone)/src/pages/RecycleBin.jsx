import { Link } from "react-router-dom";
import { fullName } from "../utils/helpers";
import ProfileIcon from "../Components/ProfileIcon";
import { setContactsLS } from "../utils/localStorage";

const RecycleBin = ({ contacts, setContacts }) => {
  const restoreContact = id => {
    const confirmRestore = window.confirm("Restore this contact?");
    if (!confirmRestore) return;
    const updated = contacts.map(c =>
      c.id === id ? { ...c, trash: false } : c
    );
    setContacts(updated);
    setContactsLS(updated);
  };

  const deleteForever = id => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete permanently?"
    );
    if (!confirmDelete) return;
    const updated = contacts.filter(c => c.id !== id);
    setContacts(updated);
    setContactsLS(updated);
  };

  const trashList = contacts.filter(c => c.trash);

  if (!trashList.length) {
    return (
      <div className="empty-screen">
        <i className="bi bi-trash"></i>
        <h3>Trash is empty</h3>
        <p>Deleted contacts will appear here</p>
      </div>
    );
  }

  return (
    <div className="page-trash">
      <div className="trash-toolbar">
        <h1>Trash</h1>
        <span style={{ fontSize: 13, color: 'var(--on-surface-variant)' }}>
          {trashList.length} contacts
        </span>
      </div>

      {trashList.map(c => (
        <div key={c.id} className="contact-item">

          <ProfileIcon contact={c} />

          <div className="contact-info">
            <div className="contact-name">{fullName(c)}</div>
            <div className="contact-email">{c.email}</div>
          </div>

          <div className="contact-actions">
            <button
              className="icon-button"
              title="Restore"
              onClick={() => restoreContact(c.id)}
            >
              <i className="bi bi-arrow-counterclockwise"></i>
            </button>

            <button
              className="icon-button"
              title="Delete forever"
              onClick={() => deleteForever(c.id)}
            >
              <i className="bi bi-x-circle"></i>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecycleBin;
