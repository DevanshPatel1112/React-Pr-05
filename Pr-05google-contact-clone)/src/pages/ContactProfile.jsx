import { Link, useNavigate, useParams } from "react-router-dom";
import { initials, fullName, colorFor } from "../utils/helpers";
import { setContactsLS } from "../utils/localStorage";

const ContactProfile = ({ contacts, setContacts }) => {
  const { id } = useParams();
  const nav = useNavigate();
  const c = contacts.find(x => x.id === parseInt(id));

  if (!c) {
    return (
      <div className="empty-screen">
        <i className="bi bi-person-x"></i>
        <h3>Contact not found</h3>
      </div>
    );
  }

  const toggleFavorite = () => {
    const updated = contacts.map(item =>
      item.id === c.id ? { ...item, favorite: !item.favorite } : item
    );
    setContacts(updated);
    setContactsLS(updated);
  };

  const handleDelete = () => {
    const updated = contacts.map(item =>
      item.id === c.id ? { ...item, trash: true } : item
    );
    setContacts(updated);
    setContactsLS(updated);
    nav("/");
  };

  const makeCall = () => {
    if (!c.phone) return alert("No phone number");
    window.location.href = `tel:${c.phone}`;
  };

  const sendEmail = () => {
    if (!c.email) return alert("No email address");
    window.location.href = `mailto:${c.email}`;
  };

  const sendSMS = () => {
    if (!c.phone) return alert("No phone number");
    window.location.href = `sms:${c.phone}`;
  };

  const openWhatsApp = () => {
    if (!c.phone) {
      alert("No phone number available");
      return;
    }
    const phone = c.phone.replace(/\D/g, "");
    const finalPhone = phone.length === 10 ? "91" + phone : phone;
    const msg = encodeURIComponent(
      `Hi ${c.first},\n\nThis message is sent via my custom Contact App.\n\nLet's connect!`
    );
    window.open(`https://wa.me/${finalPhone}?text=${msg}`, "_blank");
  };

  return (
    <div className="detail-view">

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
        <button className="icon-button" onClick={() => nav(-1)} title="Back">
          <i className="bi bi-arrow-left"></i>
        </button>

        <div style={{ flex: 1 }}></div>

        <Link to={`/edit/${c.id}`} className="icon-button" title="Edit">
          <i className="bi bi-pencil"></i>
        </Link>

        <button className="icon-button" title="Delete" onClick={handleDelete}>
          <i className="bi bi-trash"></i>
        </button>

        <button className="icon-button" title="Favorite" onClick={toggleFavorite}>
          <i className={`bi ${c.favorite ? "bi-star-fill" : "bi-star"}`}></i>
        </button>

        <button className="icon-button">
          <i className="bi bi-three-dots-vertical"></i>
        </button>
      </div>

      <div className="detail-header">
        <div
          className="avatar-large"
          style={{
            width: 96,
            height: 96,
            background: colorFor(c.first),
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 40,
            color: 'white'
          }}
        >
          {initials(c)}
        </div>

        <div className="name-area">
          <h2>{fullName(c)}</h2>
          {c.company && <p>{c.company}</p>}

          <div style={{ marginTop: 8 }}>
            <span className="category-chip">
              <i className="bi bi-person"></i> {c.label}
            </span>
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button className="action-button" onClick={makeCall}>
          <i className="bi bi-telephone"></i> Call
        </button>

        <button className="action-button" onClick={sendEmail}>
          <i className="bi bi-envelope"></i> Email
        </button>

        <button className="action-button" onClick={sendSMS}>
          <i className="bi bi-chat"></i> Message
        </button>

        <button className="action-button">
          <i className="bi bi-camera-video"></i> Video
        </button>

        <button className="action-button" onClick={openWhatsApp}>
          <i className="bi bi-whatsapp"></i> WhatsApp
        </button>

        <button className="action-button">
          <i className="bi bi-three-dots"></i> More
        </button>
      </div>

      <hr style={{ margin: "24px 0" }} />

      <div className="info-section">
        <div className="section-title">Contact info</div>

        <div className="info-field">
          <i className="bi bi-telephone"></i>
          <div>
            <div>{c.phone}</div>
            <div>{c.label}</div>
          </div>
        </div>

        <div className="info-field">
          <i className="bi bi-envelope"></i>
          <div>
            <div>{c.email}</div>
            <div>Personal</div>
          </div>
        </div>

        {c.company && (
          <div className="info-field">
            <i className="bi bi-building"></i>
            <div>
              <div>{c.company}</div>
              <div>Company</div>
            </div>
          </div>
        )}
      </div>

      <div className="info-section">
        <div className="section-title">Other</div>

        <div className="info-field">
          <i className="bi bi-calendar3"></i>
          <div>
            <div>Add birthday</div>
            <div>Birthday</div>
          </div>
        </div>

        <div className="info-field">
          <i className="bi bi-geo-alt"></i>
          <div>
            <div>Add address</div>
            <div>Address</div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default ContactProfile;
