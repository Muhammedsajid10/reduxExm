import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todoSlice.js";
import counterReducer from "../features/counterSlice.js"

export const store = configureStore({
  reducer: {
    todos: todoReducer,
    counter: counterReducer
  },
});