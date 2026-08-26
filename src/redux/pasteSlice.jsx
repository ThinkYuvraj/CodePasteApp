import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import toast from "react-hot-toast";

const API_BASE = "/api/pastes";

// Helper to get cached pastes
const getLocalPastes = () => {
  try {
    const saved = localStorage.getItem("pastes");
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

// Helper to save to local storage
const saveLocalPastes = (pastes) => {
  try {
    localStorage.setItem("pastes", JSON.stringify(pastes));
  } catch (err) {
    console.error("LocalStorage save error:", err);
  }
};

// Async Thunks
export const fetchPastes = createAsyncThunk(
  "pastes/fetchPastes",
  async (searchTerm = "") => {
    try {
      const url = searchTerm ? `${API_BASE}?search=${encodeURIComponent(searchTerm)}` : API_BASE;
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch from server");
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        saveLocalPastes(json.data);
        return json.data;
      }
      return getLocalPastes();
    } catch (error) {
      console.warn("Backend fetch failed, using local storage:", error.message);
      const local = getLocalPastes();
      if (!searchTerm) return local;
      const s = searchTerm.toLowerCase();
      return local.filter(
        (p) =>
          p.title?.toLowerCase().includes(s) ||
          p.content?.toLowerCase().includes(s)
      );
    }
  }
);

export const createPaste = createAsyncThunk(
  "pastes/createPaste",
  async (pasteData, { getState }) => {
    const pasteWithId = {
      ...pasteData,
      _id: pasteData._id || Date.now().toString(36),
      createdAt: pasteData.createdAt || new Date().toISOString(),
      views: 0,
    };

    try {
      const res = await fetch(API_BASE, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pasteWithId),
      });
      if (!res.ok) throw new Error("Failed to save to server");
      const json = await res.json();
      toast.success("Paste Created Successfully! 🚀", { duration: 2500 });
      return json.data || pasteWithId;
    } catch (error) {
      console.warn("API create fallback to local storage:", error.message);
      toast.success("Paste Saved Locally! 💾", { duration: 2500 });
      return pasteWithId;
    }
  }
);

export const updatePaste = createAsyncThunk(
  "pastes/updatePaste",
  async (pasteData) => {
    try {
      const res = await fetch(`${API_BASE}/${pasteData._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pasteData),
      });
      if (!res.ok) throw new Error("Failed to update on server");
      const json = await res.json();
      toast.success("Paste Updated Successfully! ✨", { duration: 2500 });
      return json.data || pasteData;
    } catch (error) {
      console.warn("API update fallback to local storage:", error.message);
      toast.success("Paste Updated Locally! 💾", { duration: 2500 });
      return pasteData;
    }
  }
);

export const deletePaste = createAsyncThunk(
  "pastes/deletePaste",
  async (id) => {
    try {
      const res = await fetch(`${API_BASE}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete on server");
      toast.success("Paste Deleted Successfully! 🗑️", { duration: 2500 });
      return id;
    } catch (error) {
      console.warn("API delete fallback to local storage:", error.message);
      toast.success("Paste Removed Locally! 🗑️", { duration: 2500 });
      return id;
    }
  }
);

export const resetAllPastes = createAsyncThunk(
  "pastes/resetAllPastes",
  async () => {
    try {
      await fetch(API_BASE, { method: "DELETE" });
    } catch (error) {
      console.warn("API reset error:", error);
    }
    localStorage.removeItem("pastes");
    toast.success("All Pastes Cleared! 🧹", { duration: 2500 });
    return [];
  }
);

const initialState = {
  pastes: getLocalPastes(),
  status: "idle", // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
};

export const pasteSlice = createSlice({
  name: "pastes",
  initialState,
  reducers: {
    // Synchronous fallback actions for legacy components
    addToPastes: (state, action) => {
      state.pastes.unshift(action.payload);
      saveLocalPastes(state.pastes);
      toast.success("Created Successfully", { duration: 2000 });
    },
    updateToPastes: (state, action) => {
      const index = state.pastes.findIndex((p) => p._id === action.payload._id);
      if (index >= 0) {
        state.pastes[index] = action.payload;
        saveLocalPastes(state.pastes);
      }
      toast.success("Updated Successfully", { duration: 2000 });
    },
    removeFromPastes: (state, action) => {
      state.pastes = state.pastes.filter((p) => p._id !== action.payload);
      saveLocalPastes(state.pastes);
      toast.success("Removed Successfully", { duration: 2000 });
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPastes.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchPastes.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.pastes = action.payload;
      })
      .addCase(fetchPastes.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      // Create
      .addCase(createPaste.fulfilled, (state, action) => {
        const exists = state.pastes.some((p) => p._id === action.payload._id);
        if (!exists) {
          state.pastes.unshift(action.payload);
        } else {
          state.pastes = state.pastes.map((p) =>
            p._id === action.payload._id ? action.payload : p
          );
        }
        saveLocalPastes(state.pastes);
      })
      // Update
      .addCase(updatePaste.fulfilled, (state, action) => {
        state.pastes = state.pastes.map((p) =>
          p._id === action.payload._id ? action.payload : p
        );
        saveLocalPastes(state.pastes);
      })
      // Delete
      .addCase(deletePaste.fulfilled, (state, action) => {
        state.pastes = state.pastes.filter((p) => p._id !== action.payload);
        saveLocalPastes(state.pastes);
      })
      // Reset
      .addCase(resetAllPastes.fulfilled, (state) => {
        state.pastes = [];
        saveLocalPastes([]);
      });
  },
});

export const { addToPastes, updateToPastes, removeFromPastes } = pasteSlice.actions;
export default pasteSlice.reducer;