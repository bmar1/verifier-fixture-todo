import React, { useState } from "react";

function EditTodo({ todo }) {
  const [description, setDescription] = useState(todo.description);

  const updateDescription = (event) => {
    event.preventDefault();
  };

  return (
    <form onSubmit={updateDescription}>
      <input aria-label="description" value={description} onChange={(event) => setDescription(event.target.value)} />
      <button type="submit">Save</button>
    </form>
  );
}

export default EditTodo;
