import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAnimeApi } from "../../services/animeService";

export const fetchAnime = createAsyncThunk(
  "anime/fetchAnime",
  async (_, thunkApi) => {
    try {
      return await getAnimeApi();
    } catch (error) {
      return thunkApi.rejectWithValue(
        error.response?.data?.message || "Failed to fetch anime"
      );
    }
  }
);

const animeSlice = createSlice({
  name: "anime",

  initialState: {
    anime: [],
    loading: false,
    error: null,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(fetchAnime.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.anime = action.payload;
      })
      .addCase(fetchAnime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default animeSlice.reducer;