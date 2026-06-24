import { createSlice } from "@reduxjs/toolkit";
import {
  fetchPhones,
  fetchPhoneById,
  createPhone,
  updatePhone,
  deletePhone,
  fetchPreordersByPhoneId,
  fetchExtendedPreorders,
  createPreorder,
  updatePreorder,
  deletePreorder,
} from "./thunks";

const initialState = {
  items: [],
  selectedPhone: null,
  preorders: [],
  allPreorders: [],
  isLoading: false,
  error: null,
};

const phonesSlice = createSlice({
  name: "phones",
  initialState,

  reducers: {
    clearSelectedPhone(state) {
      state.selectedPhone = null;
      state.preorders = [];
    },
  },

  extraReducers: (builder) => {
    builder
      // Phones
      .addCase(fetchPhones.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPhones.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchPhones.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(fetchPhoneById.fulfilled, (state, action) => {
        state.selectedPhone = action.payload;
      })
      .addCase(createPhone.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updatePhone.fulfilled, (state, action) => {
        state.items = state.items.map((p) =>
          p.id === action.payload.id ? action.payload : p,
        );
        if (state.selectedPhone?.id === action.payload.id) {
          state.selectedPhone = action.payload;
        }
      })
      .addCase(deletePhone.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p.id !== action.payload);
        state.allPreorders = state.allPreorders.filter(
          (o) => o.phoneId !== action.payload,
        );
      })
      // Preorders
      .addCase(fetchPreordersByPhoneId.fulfilled, (state, action) => {
        state.preorders = action.payload;
      })
      .addCase(fetchExtendedPreorders.fulfilled, (state, action) => {
        state.allPreorders = action.payload;
      })
      .addCase(createPreorder.fulfilled, (state, action) => {
        state.preorders.push(action.payload);
        state.allPreorders.push(action.payload);
      })
      .addCase(updatePreorder.fulfilled, (state, action) => {
        state.preorders = state.preorders.map((o) =>
          o.id === action.payload.id ? action.payload : o,
        );
        state.allPreorders = state.allPreorders.map((o) =>
          o.id === action.payload.id ? action.payload : o,
        );
      })
      .addCase(deletePreorder.fulfilled, (state, action) => {
        state.preorders = state.preorders.filter(
          (o) => o.id !== action.payload,
        );
        state.allPreorders = state.allPreorders.filter(
          (o) => o.id !== action.payload,
        );
      });
  },
});

export const { clearSelectedPhone } = phonesSlice.actions;
export default phonesSlice.reducer;
