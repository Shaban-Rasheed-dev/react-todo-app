/* eslint-disable react/prop-types */
import { useState } from "react";

const TodoForm = ({ addTodo }) => {
  const [value, setValue] = useState("");
  const handlesubmit = (e) => {
    e.preventDefault();
    addTodo(value);
    setValue("");
    if (!value) return;
  };
  return (
    <>
      <form action="" className="Todo-form" onSubmit={handlesubmit}>
        <input
          type="text"
          className="todo-input"
          placeholder="what is the ttask Toady!"
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
        <button type="submit" className="todo-btn">
          Add Task
        </button>
      </form>
    </>
  );
};
export default TodoForm;
