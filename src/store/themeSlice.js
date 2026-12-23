import { createSlice } from '@reduxjs/toolkit';

export const PALETTES = {
  pink:  { label: 'Pink',  primary: '#e91e63', secondary: '#7c4dff' },
  ocean: { label: 'Ocean', primary: '#0288d1', secondary: '#00acc1' },
  lime:  { label: 'Lime',  primary: '#8bc34a', secondary: '#ff9800' },
};

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: localStorage.getItem('themeMode') || 'light',
    palette: localStorage.getItem('themePalette') || 'pink',
  },
  reducers: {
    toggleMode(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      localStorage.setItem('themeMode', state.mode);
    },
    setPalette(state, action) {
      state.palette = action.payload;
      localStorage.setItem('themePalette', action.payload);
    },
  },
});

export const { toggleMode, setPalette } = themeSlice.actions;
export default themeSlice.reducer;