// src/App.jsx
import { useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router-dom";
import HeaderBar from "./Components/HeaderBar";
import SideNav from "./Components/SideNav";
import ContactEditor from "./pages/ContactEditor";
import ContactDirectory from "./pages/ContactDirectory";
import ContactProfile from "./pages/ContactProfile";
import InfoPlaceholder from "./pages/InfoPlaceholder";
import { getContacts, setContactsLS } from "./utils/localStorage";
import TagPage from "./pages/TagPage";
import { SEED } from "./data/seed";
import FrequentContacts from "./pages/FrequentContacts";
import RecycleBin from "./pages/RecycleBin";

const App = () => {
  const [q, setQ] = useState('');
  const [openSidebar, setOpenSidebar] = useState(false);
  const [contacts, setContacts] = useState(() => {
    const data = getContacts();
    return data.length ? data : SEED;
  });
  useEffect(() => {
    setContactsLS(contacts);
  }, [contacts]);

  return (
    <>
      <HeaderBar q={q} setQ={setQ} setOpenSidebar={setOpenSidebar} />
      <div className="app-layout">
        <SideNav openSidebar={openSidebar} setOpenSidebar={setOpenSidebar} />
        <main className="main">
          <Routes>
            <Route path="/" element={<ContactDirectory contacts={contacts} q={q} />} />
            <Route path="/contact/:id" element={<ContactProfile contacts={contacts} setContacts={setContacts} />} />
            <Route path="/new" element={<ContactEditor contacts={contacts} setContacts={setContacts} />} />
            <Route path="/edit/:id" element={<ContactEditor contacts={contacts} setContacts={setContacts} edit />} />
            <Route path="/directory" element={<InfoPlaceholder icon="bi-building" title="Directory" desc="Your organization's contacts will appear here." />} />
            <Route path="/trash" element={<RecycleBin contacts={contacts} setContacts={setContacts} />} />
            <Route path="/merge" element={<InfoPlaceholder icon="bi-intersect" title="Merge & fix" desc="Duplicate contacts will appear here." />} />
            <Route path="/import" element={<InfoPlaceholder icon="bi-upload" title="Import contacts" desc="Upload a CSV or vCard file." />} />
            <Route path="/export" element={<InfoPlaceholder icon="bi-download" title="Export contacts" desc="Download your contacts as a CSV or vCard." />} />
            <Route path="/label/:name" element={<TagPage contacts={contacts} />} />
            <Route path="/frequent" element={<FrequentContacts contacts={contacts} />} />
          </Routes>
        </main>
      </div>

      <Link to="/new" className="fab d-flex d-md-none" title="New contact">
        <i className="bi bi-plus-lg"></i>
      </Link>
    </>
  );
};

export default App;
