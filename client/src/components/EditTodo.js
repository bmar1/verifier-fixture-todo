import React, { useState } from "react";
import { API } from "../api";

function EditTodo({ todo }) {
  const [description, setDescription] = useState(todo.description);

  const updateDescription = async (event) => {
    event.preventDefault();
    await fetch(`${API}/todos/${todo.todo_id}`, {
      method: "PUT",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify({ description }),
    });
    window.location = "/";
  };

  return (
    <form onSubmit={updateDescription}>
      <input aria-label="description" value={description} onChange={(event) => setDescription(event.target.value)} />
      <button type="submit">Save</button>
    </form>
  );
}

export default EditTodo;
