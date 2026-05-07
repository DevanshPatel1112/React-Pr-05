import { colorFor, initials } from "../utils/helpers";

const ProfileIcon = ({ contact, size = 40 }) => (
  <div
    className="profile-icon"
    style={{
      width: size,
      height: size,
      background: colorFor(contact.first),
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Google Sans', sans-serif",
      fontWeight: 500,
      color: 'white',
      fontSize: size * 0.4,
      flexShrink: 0
    }}
  >
    {initials(contact)}
  </div>
);

export default ProfileIcon;
