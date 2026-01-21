import { useState } from "react";
import TodoForm from "./components/TodoForm";
import Todo from "./components/Todo";

export interface TodoType {
  id: number;
  title: string;
  isCompleted: boolean;
}

function App() {
  const [todos, setTodos] = useState<TodoType[]>([
    { id: 1, title: "Go to gym", isCompleted: false },
  ]);
  const [val, setVal] = useState<string>("");

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, isCompleted: !t.isCompleted } : t,
      ),
    );
  };
  
  const deleteTodo = (id: number) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div style={{ marginLeft: "43%" }}>
      <TodoForm value={val} setter={setVal} setTodos={setTodos} todos={todos} />
      <Todo todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  );
}

export default App;
