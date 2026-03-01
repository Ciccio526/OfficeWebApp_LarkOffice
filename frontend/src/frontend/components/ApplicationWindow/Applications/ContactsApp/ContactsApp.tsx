import { useEffect, useState } from "react";
import {
  useCreateContactQuery,
  useDeleteContactQuery,
  useListContactQuery,
  useUpdateContactQuery,
  type Contact,
} from "../../../../../api/hooks/contactRequests"

export function ContactApp() {
  const [showModal, setShowModal] = useState(false);

  const [uuid, setUuid] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [phoneNum, setPhoneNum] = useState("");
  const [email, setEmail] = useState("");

  /* ============================= */
  /* LIST */
  /* ============================= */

  const {
    data: contactList,
    refetch: refetchList,
  } = useListContactQuery(null);

  useEffect(() => {
    refetchList();
  }, []);

  /* ============================= */
  /* CREATE */
  /* ============================= */

  const {
    refetch: createContact,
    isFetching: isCreating,
  } = useCreateContactQuery({
    name,
    phoneNum,
    email: email || undefined,
  });

  /* ============================= */
  /* UPDATE */
  /* ============================= */

  const {
    refetch: updateContact,
    isFetching: isUpdating,
  } = useUpdateContactQuery({
    uuid: uuid ?? "",
    name,
    phoneNum,
    email: email || undefined,
  });

  /* ============================= */
  /* DELETE */
  /* ============================= */

  const {
    refetch: deleteContact,
    isFetching: isDeleting,
  } = useDeleteContactQuery({
    uuid: uuid ?? "",
  });

  /* ============================= */
  /* Handlers */
  /* ============================= */

  const handleCreateClick = () => {
    setUuid(null);
    setName("");
    setPhoneNum("");
    setEmail("");
    setShowModal(true);
  };

  const handleContactClick = (contact: Contact) => {
    setUuid(contact.uuid);
    setName(contact.name);
    setPhoneNum(contact.phoneNum);
    setEmail(contact.email ?? "");
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!name || !phoneNum) return;

    if (uuid) {
      await updateContact();
    } else {
      await createContact();
    }

    setShowModal(false);
    refetchList();
  };

  const handleDelete = async () => {
    if (!uuid) return;

    await deleteContact();
    setShowModal(false);
    refetchList();
  };

  const isSaving = isCreating || isUpdating;

  /* ============================= */
  /* UI */
  /* ============================= */

  return (
    <div style={{ padding: 20 }}>
      <h2>Contacts</h2>

      <button onClick={handleCreateClick}>Create Contact</button>

      <div
        style={{
          marginTop: 20,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {contactList?.length ? (
          contactList.map((contact) => (
            <button
              key={contact.uuid}
              onClick={() => handleContactClick(contact)}
              style={{
                padding: "10px",
                textAlign: "left",
                border: "1px solid #ccc",
                background: "white",
                cursor: "pointer",
              }}
            >
              <strong>{contact.name}</strong>
              <div>{contact.phoneNum}</div>
              {contact.email && <div>{contact.email}</div>}
            </button>
          ))
        ) : (
          <div>No contacts found</div>
        )}
      </div>

      {/* ================= Modal ================= */}

      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            background: "rgba(0,0,0,0.2)",
          }}
        >
          <div
            style={{
              background: "white",
              padding: 20,
              width: 400,
              display: "flex",
              flexDirection: "column",
              gap: 15,
            }}
          >
            <h3>{uuid ? "Edit Contact" : "New Contact"}</h3>

            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              placeholder="Phone Number"
              value={phoneNum}
              onChange={(e) => setPhoneNum(e.target.value)}
            />

            <input
              placeholder="Email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 10,
              }}
            >
              <div>
                {uuid && (
                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    style={{ color: "red" }}
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </button>
                )}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setShowModal(false)}>Cancel</button>
                <button onClick={handleSave} disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}