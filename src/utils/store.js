import { configureStore } from "@reduxjs/toolkit";
import appSlice from "./appSlice";   // both are inside utils

const store = configureStore({
  reducer: {
    app: appSlice,
  },
});

export default store;



