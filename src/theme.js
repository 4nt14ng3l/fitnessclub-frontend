import { createTheme } from '@mui/material/styles';
import { PALETTES } from './store/themeSlice';

export function buildMUITheme(mode, palette) {
  const c = PALETTES[palette] ?? PALETTES.pink;
  return createTheme({
    palette: { mode, primary: { main: c.primary }, secondary: { main: c.secondary } },
    shape: { borderRadius: 12 },
  });
}