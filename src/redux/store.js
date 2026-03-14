import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "./tasksSlice";
import columnsReducer from "./columnsSlice";
import { apiSlice } from "./api/apiSlice";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    columns: columnsReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});