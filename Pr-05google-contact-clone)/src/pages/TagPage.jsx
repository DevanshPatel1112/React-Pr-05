import { useParams, Link } from "react-router-dom";
import { fullName } from "../utils/helpers";
import ProfileIcon from "../Components/ProfileIcon";

const TagPage = ({ contacts = [] }) => {
  const { name } = useParams();
  const key = name?.trim().toLowerCase();

  const labelIcons = {
    friends: "bi-people-fill",
    family: "bi-house-heart-fill",
    work: "bi-briefcase-fill"
  };
  const iconClass = labelIcons[key] || "bi-bookmark";

  const filtered = contacts.filter(
    c => c.label?.trim().toLowerCase() === key && !c.trash
  );

  return (
    <div className="container py-3">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h4 className="fw-semibold m-0 d-flex align-items-center">
          <i className={`bi ${iconClass} me-2`}></i>
          {name}
        </h4>

        <span className="text-muted">{filtered.length} contacts</span>
      </div>

      {!filtered.length ? (
        <div className="text-center text-muted mt-5">
          <i className="bi bi-person-x fs-1"></i>
          <h5 className="mt-3">No contacts in "{name}"</h5>
        </div>
      ) : (
        <div className="list-group shadow-sm rounded">
          {filtered.map(c => (
            <Link
              key={c.id}
              to={`/contact/${c.id}`}
              className="list-group-item list-group-item-action d-flex align-items-center gap-3"
            >
              <ProfileIcon contact={c} />
              <div className="flex-grow-1">
                <div className="fw-semibold">{fullName(c)}</div>
                <div className="text-muted small">{c.email}</div>
              </div>
              <i className="bi bi-chevron-right text-muted"></i>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default TagPage;
