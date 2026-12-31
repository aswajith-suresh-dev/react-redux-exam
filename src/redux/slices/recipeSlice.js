import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchRecipies = createAsyncThunk(
  "recipies/fetchRecipies",
  async () => {
    const response = await axios.get("https://dummyjson.com/recipes");
    return response.data.recipes;
  },
);

const recipeSlice = createSlice({
  name: "recipies",

  initialState: {
    recipies: [],
    loading: false,
    error: null,
    search: "",
  },

  reducers: {
    addRecipe: (state, action) => {
      state.recipies.push(action.payload);
    },
    deleteRecipe: (state, action) => {
      state.recipies = state.recipies.filter(
        (recipe) => recipe.id !== action.payload,
      );
    },
    updateRecipe: (state, action) => {
      const { id, updatedRecipe } = action.payload;

      const recipe = state.recipies.find((recipe) => recipe.id === id);

      if (recipe) {
        recipe.name = updatedRecipe.name;
        recipe.cuisine = updatedRecipe.cuisine;
        recipe.image = updatedRecipe.image;
      }
    },
    searchRecipe: (state, action) => {
      state.search = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchRecipies.pending, (state) => {
        state.loading = true;
      })

      .addCase(fetchRecipies.fulfilled, (state, action) => {
        state.recipies = action.payload;
        state.loading = false;
      })

      .addCase(fetchRecipies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});
export const {
  addRecipe,
  deleteRecipe,
  updateRecipe,
  searchRecipe,
} = recipeSlice.actions;export default recipeSlice.reducer;
