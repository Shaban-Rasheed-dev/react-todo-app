/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useState } from "react";

const EditTodoForm = ({ editTodo, task }) => {
  const [value, setValue] = useState(task.task);
  const handlesubmit = (e) => {
    e.preventDefault();
    editTodo(value, task.id);
    setValue("");
  };
  return (
    <>
      <form action="" className="Todo-form" onSubmit={handlesubmit}>
        <input
          type="text"
          className="todo-input"
          placeholder="Update task"
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
        <button type="submit" className="todo-btn">
          update Task
        </button>
      </form>
    </>
  );
};
export default EditTodoForm;
