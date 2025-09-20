import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    role: 'user',
    favourites: [],
  },
  reducers: {
    setRole: (state, action) => {
      state.role = action.payload;
    },
    toggleFavourite: (state, action) => {
      const recipeId = action.payload;
      if (state.favourites.includes(recipeId)) {
        state.favourites = state.favourites.filter(id => id !== recipeId);
      } else {
        state.favourites.push(recipeId);
      }
    },
  },
});

export const { setRole, toggleFavourite } = userSlice.actions;
export default userSlice.reducer;
