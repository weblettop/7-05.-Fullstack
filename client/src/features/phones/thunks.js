import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../../api/axios";

// === Phones ===

export const fetchPhones = createAsyncThunk(
  "phones/fetchAll",
  async (_, thunkAPI) => {
    try {
      const { data } = await axios.get("/phones");
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const fetchPhoneById = createAsyncThunk(
  "phones/fetchById",
  async (id, thunkAPI) => {
    try {
      const { data } = await axios.get(`/phones/${id}`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const createPhone = createAsyncThunk(
  "phones/create",
  async (body, thunkAPI) => {
    try {
      const { data } = await axios.post("/phones", body);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const updatePhone = createAsyncThunk(
  "phones/update",
  async ({ id, body }, thunkAPI) => {
    try {
      const { data } = await axios.patch(`/phones/${id}`, body);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const deletePhone = createAsyncThunk(
  "phones/delete",
  async (id, thunkAPI) => {
    try {
      await axios.delete(`/phones/${id}`);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// === Preorders ===

export const fetchPreordersByPhoneId = createAsyncThunk(
  "phones/fetchPreorders",
  async (phoneId, thunkAPI) => {
    try {
      const { data } = await axios.get(`/phones/${phoneId}/preorders`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const fetchExtendedPreorders = createAsyncThunk(
  "preorders/fetchAll",
  async (_, thunkAPI) => {
    try {
      const { data } = await axios.get("/preorders");
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const createPreorder = createAsyncThunk(
  "preorders/create",
  async (body, thunkAPI) => {
    try {
      const { data } = await axios.post("/preorders", body);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const updatePreorder = createAsyncThunk(
  "preorders/update",
  async ({ id, body }, thunkAPI) => {
    try {
      const { data } = await axios.patch(`/preorders/${id}`, body);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

export const deletePreorder = createAsyncThunk(
  "preorders/delete",
  async (id, thunkAPI) => {
    try {
      await axios.delete(`/preorders/${id}`);
      return id;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);
