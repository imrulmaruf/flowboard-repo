  import { createSlice } from "@reduxjs/toolkit";

  const columnsSlice = createSlice({

    name: "columns",

    initialState: ["To Do","In Progress","Review","Done"],

    reducers: {

      reorderColumns: (state,action)=>{

        const {oldIndex,newIndex} = action.payload

        const item = state.splice(oldIndex,1)[0]

        state.splice(newIndex,0,item)

      }

    }

  })

  export const {reorderColumns} = columnsSlice.actions

  export default columnsSlice.reducer