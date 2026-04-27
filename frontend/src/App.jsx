import { useState, useEffect, useCallback } from "react";
import ContactList from "./ContactList";
import ContactForm from "./ContactForm";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);
  const [isModalOpened, setIsModalOpened] = useState(false);
  const [currentContact, setCurrentContact] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  const fetchContacts = useCallback(async (query = "") => {
    const searchParam = query ? `?search=${encodeURIComponent(query)}` : "";
    const response = await fetch(`http://127.0.0.1:5000/contacts${searchParam}`);
    const data = await response.json();
    setContacts(data.contacts);
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      fetchContacts(searchQuery);
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [searchQuery, fetchContacts]);

  const handleSearch = (query) => {
    setSearchQuery(query);
  };

  const closeModal = () => {
    setIsModalOpened(false);
    setCurrentContact({});
  };

  const openCreateModal = () => {
    if (!isModalOpened) setIsModalOpened(true);
  };

  const openEditModal = (contact) => {
    if (isModalOpened) return;
    setCurrentContact(contact);
    setIsModalOpened(true);
  };

  const onUpdate = () => {
    closeModal();
    fetchContacts(searchQuery);
  };

  return (
    <div className="app-container">
      <ContactList
        contacts={contacts}
        updateContact={openEditModal}
        updateCallback={() => fetchContacts(searchQuery)}
        onSearch={handleSearch}
        searchQuery={searchQuery}
      />
      <button onClick={openCreateModal} className="create-btn">
        Create New Contact
      </button>
      {isModalOpened && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={closeModal}>
              &times;
            </span>
            <ContactForm
              existingContact={currentContact}
              updateCallback={onUpdate}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
