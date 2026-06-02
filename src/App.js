import React, { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState(() => {
    const savedNotes = localStorage.getItem("notes");
    return savedNotes ? JSON.parse(savedNotes) : [];
  });

  const [editIndex, setEditIndex] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = () => {
    if (note.trim() === "") return;

    setNotes([...notes, note]);
    setNote("");
    inputRef.current.focus();
  };

  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  const editNote = (index) => {
    setNote(notes[index]);
    setEditIndex(index);
    inputRef.current.focus();
  };

  const saveNote = (index) => {
    if (note.trim() === "") return;

    const updatedNotes = [...notes];
    updatedNotes[index] = note;

    setNotes(updatedNotes);
    setNote("");
    setEditIndex(null);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>📝 Notes App</h1>
        <p className="subtitle">
          Write, Update and Organize your Notes
        </p>

        <div className="input-section">
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter your note..."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />

          <button className="add-btn" onClick={addNote}>
            + Add Note
          </button>
        </div>

        <div className="notes-list">
          {notes.length === 0 ? (
            <p className="empty">No Notes Available</p>
          ) : (
            notes.map((item, index) => (
              <div className="note-card" key={index}>
                <div className="note-content">
                  <h3>{item}</h3>
                </div>

                <div className="button-group">
                  <button
                    className="edit-btn"
                    onClick={() => editNote(index)}
                  >
                    Edit
                  </button>

                  {editIndex === index && (
                    <button
                      className="save-btn"
                      onClick={() => saveNote(index)}
                    >
                      Save
                    </button>
                  )}

                  <button
                    className="delete-btn"
                    onClick={() => deleteNote(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="footer">
          Total Notes : {notes.length}
        </div>
      </div>
    </div>
  );
}

export default App;