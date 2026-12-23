import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';

describe('App — интеграция', () => {
  beforeEach(() => {
    // мок: сервера нет → слайсы откатятся на мок-данные
    global.fetch = jest.fn().mockRejectedValue(new Error('no server'));
  });
  afterEach(() => jest.restoreAllMocks());

  it('показывает логин, а после входа — workspace с данными', async () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );

    expect(screen.getByText('Welcome')).toBeInTheDocument();

    await userEvent.type(screen.getByPlaceholderText('Email'), 'admin@fitness.com');
    await userEvent.type(screen.getByPlaceholderText('Password'), '123');
    await userEvent.click(screen.getByRole('button', { name: 'Login' }));

    expect(await screen.findByText('🏋️ Fitness Club')).toBeInTheDocument();
    // ждём откат на мок-данные (в thunk стоит задержка 800мс)
    expect(await screen.findByText('Users (3)', {}, { timeout: 3000 })).toBeInTheDocument();
  });

  it('без авторизации в workspace не пускает', () => {
    render(
      <Provider store={store}>
        <App />
      </Provider>
    );
    expect(screen.queryByText('🏋️ Fitness Club')).not.toBeInTheDocument();
  });
});