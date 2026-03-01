import { useEffect, useRef, useState } from "react";
import {
  useCreateTodoQuery,
  useGetTodoQuery,
  useListTodoQuery,
  useDeleteTodoQuery,
} from "../../../../../api/hooks/todoRequests";
import styles from "./ToDoLIstApp.module.css";

interface TodoNote {
  title: string;
  body_text: string;
  id: number;
}

export function ToDoListApp() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [currentId, setCurrentId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const buttonRowRef = useRef<HTMLDivElement>(null);

  // LIST ALL TODOS
  const { data: listData, refetch: refetchList } = useListTodoQuery(null);

  // CREATE / UPDATE TODO
  const {
    refetch: createTodo,
    isFetching: isSaving,
  } = useCreateTodoQuery({
    id: currentId ?? undefined,
    title,
    body_text: body,
  });

  // GET SINGLE TODO
  const { data: getData } = useGetTodoQuery(currentId);

  // DELETE TODO
  const {
    refetch: deleteTodo,
    isFetching: isDeleting,
  } = useDeleteTodoQuery({
    id: currentId ?? 0,
  });

  // Open modal for new todo
  const handleNewClick = () => {
    setCurrentId(null);
    setTitle("");
    setBody("");
    setShowModal(true);
  };

  // Save todo (create or update)
  const handleSaveClick = async () => {
    await createTodo();
    setShowModal(false);
    refetchList();
  };

  // Open dropdown list of todos
  const handleLoadClick = () => {
    refetchList();
    setShowDropdown(true);
  };

  // Open modal to edit todo
  const handleItemClick = (item: TodoNote) => {
    setCurrentId(item.id);
    setTitle(item.title);
    setBody(item.body_text);
    setShowDropdown(false);
    setShowModal(true);
  };

  // Delete current todo
  const handleDeleteClick = async () => {
    if (currentId == null) return;
    await deleteTodo();
    setShowModal(false);
    refetchList();
  };

  // Update title/body when getData changes
  useEffect(() => {
    if (getData) {
      setTitle(getData.title);
      setBody(getData.body_text);
    }
  }, [getData]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        buttonRowRef.current &&
        !buttonRowRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={styles.todoAppContainer}
      style={{
        width: "100%",
        height: "100%",
        padding: 14,
        boxSizing: "border-box",
        position: "relative",
      }}
    >
      <div
        ref={buttonRowRef}
        style={{ display: "flex", gap: 30, position: "relative" }}
      >
        <button onClick={handleNewClick}>New</button>
        <button onClick={handleLoadClick}>Load</button>

        {showDropdown && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              width: "96%",
              maxHeight: "200px",
              overflowY: "auto",
              backgroundColor: "white",
              border: "1px solid #ccc",
              zIndex: 1000,
            }}
          >
            {listData?.todoList?.length > 0 ? (
              listData.todoList.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  style={{
                    display: "block",
                    width: "100%",
                    padding: "5px 10px",
                    textAlign: "left",
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  {item.title}
                </button>
              ))
            ) : (
              <div style={{ padding: "5px 10px" }}>No saved todos</div>
            )}
          </div>
        )}
      </div>

      {showModal && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "transparent",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 2000,
          }}
        >
          <div
            style={{
              background: "white",
              padding: 20,
              width: "400px",
              height: "400px",
              borderRadius: 8,
              display: "flex",
              flexDirection: "column",
              gap: 15,
              boxShadow: "none",
            }}
          >
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                border: "none",
                borderBottom: "2px solid black",
                padding: "5px",
                fontSize: "18px",
                outline: "none",
              }}
            />

            <textarea
              placeholder="Write your note here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              style={{
                width: "100%",
                height: "600px",
                resize: "none",
                padding: "10px",
                fontSize: "14px",
                border: "1px solid #ffffff",
                borderRadius: 4,
                outline: "none",
              }}
            />

            {/* Buttons: Delete, Cancel, Save */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <div>
                {currentId != null && (
                  <button
                    onClick={handleDeleteClick}
                    disabled={isDeleting}
                    style={{ color: "red" }}
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </button>
                )}
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setShowModal(false)}>Cancel</button>
                <button onClick={handleSaveClick} disabled={isSaving}>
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