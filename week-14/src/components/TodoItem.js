import React from "react";

export default function TodoItem({ todo, deleteTodo }) {
  return (
    <li>
      {todo}
      <button onClick={deleteTodo} style={{ marginLeft: "10px" }}>
        Delete
      </button>
    </li>
  );
}