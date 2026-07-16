import { createSlice } from "@reduxjs/toolkit";
import  toast  from "react-hot-toast";

const initialState = {
  pastes: localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : [],
};

export const pasteSlice = createSlice({
  name: "pastes",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      state.pastes.push(action.payload);

      localStorage.setItem("pastes", JSON.stringify(state.pastes));
      toast("Created Successfully",  { duration: 2000}
)},

    updateToPastes: (state, action) => {
      const index = state.pastes.findIndex(
        (paste) => paste._id === action.payload._id,
      );

      if (index >= 0) {
        state.pastes[index] = action.payload;

        localStorage.setItem("pastes", JSON.stringify(state.pastes));
      }
      toast("Updated Successfully",  { duration: 2000}
)}, 
    removeFromPastes: (state, action) => {
      state.pastes = state.pastes.filter(
        (paste) => paste._id !== action.payload,
      );

     localStorage.setItem("pastes", JSON.stringify(state.pastes));

      toast("Removed Successfully",{ duration: 2000}
)}, 
    resetAllPastes: (state) => {
      state.pastes = [];
      localStorage.removeItem("pastes");
      toast("Reset Successfully",  { duration: 2000}
)}, 
  },
});

export const { addToPastes, updateToPastes, removeFromPastes, resetAllPastes } = pasteSlice.actions;
export default pasteSlice.reducer; 