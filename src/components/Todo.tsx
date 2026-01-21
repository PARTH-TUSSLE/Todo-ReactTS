import React from "react";
import type { TodoType } from "../App";

interface TodoProps {
  todos: TodoType[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

function Todo({ todos, onToggle, onDelete }: TodoProps) {
  let isCompletedStyle = {
    textDecoration: "line-through",
  };

  let deleteHandler = ( id: number ) => {
    onDelete(id);
  }

  let markAsDone = ( id:number ) => {
    onToggle(id);
  }

  return (
    <div>
      {todos.map((todo) => (
        <div
        key={todo.id}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            transform: "translateX(-270px)",
          }}
        >
          <h4
            style={
              todo.isCompleted === true
                ? isCompletedStyle
                : { textDecoration: "none" }
            }
          >
            {todo.title}
          </h4>{" "}
          &nbsp; &nbsp; 
          <button onClick={ () => markAsDone(todo.id) } >Mark as Done</button>&nbsp;
          <button onClick={ () => deleteHandler(todo.id) } >Delete❌</button>
        </div>
      ))}
    </div>
  );
}

export default Todo;
