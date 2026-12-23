import { useDispatch, useSelector } from 'react-redux';
import { Box, IconButton, Tooltip, ToggleButton, ToggleButtonGroup } from '@mui/material';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import { toggleMode, setPalette, PALETTES } from '../store/themeSlice';

export function ThemeSwitcher() {
  const dispatch = useDispatch();
  const { mode, palette } = useSelector((s) => s.theme);

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <ToggleButtonGroup exclusive size="small" value={palette}
        onChange={(_, v) => v && dispatch(setPalette(v))}>
        {Object.entries(PALETTES).map(([key, p]) => (
          <ToggleButton key={key} value={key} sx={{ px: 1.25, py: 0.25 }}>
            <Box component="span" sx={{
              width: 12, height: 12, borderRadius: '50%',
              bgcolor: p.primary, mr: 0.75, border: '1px solid rgba(0,0,0,.2)',
            }} />
            {p.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Tooltip title={mode === 'light' ? 'Тёмная тема' : 'Светлая тема'}>
        <IconButton aria-label="Переключить тему" onClick={() => dispatch(toggleMode())} color="inherit">
          {mode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
        </IconButton>
      </Tooltip>
    </Box>
  );
}