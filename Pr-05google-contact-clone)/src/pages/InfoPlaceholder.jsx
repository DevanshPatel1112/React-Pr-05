const InfoPlaceholder = ({ icon, title, desc }) => (
  <div className="empty-screen">
    <i className={`bi ${icon}`}></i>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

export default InfoPlaceholder;
