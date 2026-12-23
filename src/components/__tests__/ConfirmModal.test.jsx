import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConfirmModal } from '../ConfirmModal';

describe('ConfirmModal', () => {
  it('показывает текст и вызывает onConfirm', async () => {
    const onConfirm = jest.fn();
    render(
      <ConfirmModal
        open
        title="Подтвердите удаление"
        text="Удалить запись с ID 5?"
        onConfirm={onConfirm}
        onClose={jest.fn()}
      />
    );

    expect(screen.getByText('Удалить запись с ID 5?')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Удалить' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('закрытая модалка ничего не рендерит', () => {
    render(
      <ConfirmModal open={false} title="X" text="Y" onConfirm={jest.fn()} onClose={jest.fn()} />
    );
    expect(screen.queryByText('Y')).not.toBeInTheDocument();
  });
});