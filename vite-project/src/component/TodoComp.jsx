import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "../features/todoSlice.js";
import { useState } from "react";


const TodoComp = () => {
  const [text, setText] = useState("");
  const todos = useSelector(state => state.todos.list);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Todo App</h1>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button onClick={() => {
        dispatch(addTodo(text));
        setText("");
      }}>
        Add
      </button>

      {todos.map(todo => (
        <div key={todo.id}>
          <span
            onClick={() => dispatch(toggleTodo(todo.id))}
            style={{
              textDecoration: todo.completed ? "line-through" : "none",
              cursor: "pointer"
            }}
          >
            {todo.text}
          </span>

          <button onClick={() => dispatch(deleteTodo(todo.id))}>
            ❌
          </button>
        </div>
      ))}
    </div>
  );
}

export default TodoComp
