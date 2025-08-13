import { configureStore } from "@reduxjs/toolkit";
import booksReducer from "../features/booksSlice";



const store = configureStore({
  reducer: {
    booksR: booksReducer
  }
});

export default store; // ✅ Default export






