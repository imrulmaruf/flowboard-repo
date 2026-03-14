import { createSlice } from "@reduxjs/toolkit";

const tasksSlice = createSlice({
  name: "tasks",
  initialState: [],

  reducers: {

    setTasks: (state, action) => action.payload,

    addTask: (state, action) => {
      state.push(action.payload);
    },

    updateTaskStatus: (state, action) => {
      const { taskId, status } = action.payload;

      const task = state.find(t => t.id === taskId);

      if (task) {
        task.status = status;
      }
    },

    deleteTask: (state, action) => {
      return state.filter(task => task.id !== action.payload);
    }

  }
});

export const {
  setTasks,
  addTask,
  updateTaskStatus,
  deleteTask
} = tasksSlice.actions;

export default tasksSlice.reducer;