import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, toggleTodo } from "./features/todoSlice.js";
import { useState } from "react";
import TodoComp from "./component/TodoComp.jsx";
import CounterApp from "./component/CounterApp.jsx";

function App() {
  

  return (
    <div>
      <TodoComp/>
      <CounterApp/>
    </div>
  )
}

export default App;