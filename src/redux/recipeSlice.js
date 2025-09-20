import { createSlice } from '@reduxjs/toolkit';

const recipeSlice = createSlice({
  name: 'recipes',
  initialState: {
    list: [
      { id: 1, name: 'Paneer Tikka', ingredients: ['Paneer', 'Spices'], instructions: 'Grill it well.' },
    ],
  },
  reducers: {
    addRecipe: (state, action) => {
      const exists = state.list.find(r => r.id === action.payload.id);
      if (!exists) state.list.push(action.payload);
    },
    deleteRecipe: (state, action) => {
      state.list = state.list.filter(r => r.id !== action.payload);
    },
  },
});

export const { addRecipe, deleteRecipe } = recipeSlice.actions;
export default recipeSlice.reducer;