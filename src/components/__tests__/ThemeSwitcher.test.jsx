import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { ThemeProvider } from '@mui/material/styles';
import themeReducer, { PALETTES } from '../../store/themeSlice';
import { buildMUITheme } from '../../theme';
import { ThemeSwitcher } from '../ThemeSwitcher';

const makeStore = () => configureStore({ reducer: { theme: themeReducer } });

const renderWith = (store) =>
  render(
    <Provider store={store}>
      <ThemeProvider theme={buildMUITheme('light', 'pink')}>
        <ThemeSwitcher />
      </ThemeProvider>
    </Provider>
  );

describe('ThemeSwitcher — переключение цветов', () => {
  it('меняет палитру', async () => {
    const store = makeStore();
    renderWith(store);

    expect(PALETTES[store.getState().theme.palette].primary).toBe('#e91e63');
    await userEvent.click(screen.getByRole('button', { name: 'Ocean' }));
    expect(store.getState().theme.palette).toBe('ocean');
  });

  it('переключает light → dark', async () => {
    const store = makeStore();
    renderWith(store);

    await userEvent.click(screen.getByRole('button', { name: 'Переключить тему' }));
    expect(store.getState().theme.mode).toBe('dark');
  });
});