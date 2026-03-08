import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";

export interface UserRow {
  id: number;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  lastActive: string;
  usage: number;
}

interface DataState {
  users: UserRow[];
  status: "idle" | "loading" | "failed";
  error: string | null;
}

const initialState: DataState = {
  users: [],
  status: "idle",
  error: null
};

export const fetchUsers = createAsyncThunk<UserRow[], void, { rejectValue: string }>(
  "data/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const res = await fetch("/api/users");

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        return rejectWithValue(data.message || "Failed to load users");
      }

      const data = (await res.json()) as UserRow[];
      return data;
    } catch (error) {
      console.error(error);
      return rejectWithValue("Unable to reach data service");
    }
  }
);

const dataSlice = createSlice({
  name: "data",
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchUsers.pending, state => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = "idle";
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load users";
      });
  }
});

export const selectUsers = (state: RootState) => state.data.users;
export const selectUsersStatus = (state: RootState) => state.data.status;
export const selectUsersError = (state: RootState) => state.data.error;

export default dataSlice.reducer;

