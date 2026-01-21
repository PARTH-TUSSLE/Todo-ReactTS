import React, { type ChangeEvent, type Dispatch, type FormEvent, type SetStateAction } from 'react'
import type { TodoType } from '../App';

interface TodoFormProps {
  value: string;
  setter: Dispatch<SetStateAction<string>>;
  setTodos: React.Dispatch<React.SetStateAction<TodoType[]>>;
  todos: TodoType[];
}

function TodoForm( { value, setter, setTodos, todos }: TodoFormProps ) {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
    let newTodo:TodoType = {id: Date.now(),title: value,isCompleted: false }
    setTodos((prev) => [...prev, newTodo]);

    setter("");
    
  }
  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={value}
        onChange={(e) => setter(e.target.value)}
      />{" "}
      &nbsp;
      <button type="submit">Add Todo</button>
    </form>
  );
}

export default TodoForm
