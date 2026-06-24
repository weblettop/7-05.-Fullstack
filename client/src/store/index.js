import { configureStore } from "@reduxjs/toolkit";
import phonesReducer from "../features/phones/slice";

export const store = configureStore({
  reducer: {
    phones: phonesReducer,
  },
});
