import { useState } from "react";

// The form keeps its own input values until the user presses Add.
export default function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading

    // Validation: both fields are required
    if (!title.trim() || !description.trim()) {
      setError("Add a title and a description.");
      return;
    }

    // Send the new project up to App, then clear the form
    onAddProject({ title: title.trim(), description: description.trim() });
    setTitle("");
    setDescription("");
    setError("");
  }

  return (
    <form className="panel form" onSubmit={handleSubmit}>
      <h2>Add Project</h2>

      <label htmlFor="title">Title</label>
      <input
        id="title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        rows="4"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {error && <p className="error" role="alert">{error}</p>}

      <button type="submit">Add</button>
    </form>
  );
}