import React from "react";

const ContactList = ({ 
    contacts, 
    updateContact, 
    updateCallback, 
    onSearch, 
    searchQuery 
}) => {
    const onDelete = async (id) => {
        try {
            const options = {
                method: "DELETE",
            };
            const response = await fetch(
                `http://127.0.0.1:5000/delete_contact/${id}`,
                options
            );
            if (response.status === 200) {
                updateCallback();
            } else {
                console.error("Failed to delete");
            }
        } catch (error) {
            alert(error);
        }
    };

    const onToggleFavorite = async (id) => {
        try {
            const options = {
                method: "PATCH",
            };
            const response = await fetch(
                `http://127.0.0.1:5000/toggle_favorite/${id}`,
                options
            );
            if (response.status === 200) {
                updateCallback();
            } else {
                console.error("Failed to toggle favorite");
            }
        } catch (error) {
            alert(error);
        }
    };

    return (
        <div className="contact-list-container">
            <div className="list-header">
                <h2>Contacts</h2>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchQuery}
                        onChange={(e) => onSearch(e.target.value)}
                        className="search-input"
                    />
                </div>
            </div>
            <table>
                <thead>
                    <tr>
                        <th className="favorite-header"></th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((contact) => (
                        <tr 
                            key={contact.id} 
                            className={contact.favorite ? "favorite-row" : ""}
                        >
                            <td className="favorite-cell">
                                <button
                                    onClick={() => onToggleFavorite(contact.id)}
                                    className={`favorite-btn ${contact.favorite ? "active" : ""}`}
                                    title={contact.favorite ? "Remove from favorites" : "Add to favorites"}
                                >
                                    {contact.favorite ? "★" : "☆"}
                                </button>
                            </td>
                            <td>{contact.firstName}</td>
                            <td>{contact.lastName}</td>
                            <td>{contact.email}</td>
                            <td>
                                <button onClick={() => updateContact(contact)}>
                                    Update
                                </button>
                                <button onClick={() => onDelete(contact.id)}>
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {contacts.length === 0 && (
                <p className="no-contacts">
                    {searchQuery ? "No contacts match your search." : "No contacts yet. Create your first contact!"}
                </p>
            )}
        </div>
    );
};

export default ContactList;
