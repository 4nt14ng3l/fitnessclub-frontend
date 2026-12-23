import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { EntityForm } from '../EntityForm';

const fields = [
  { name: 'firstName', label: 'FirstName' },
  { name: 'email', label: 'Email', type: 'email' },
];

describe('EntityForm — валидация формы', () => {
  it('не отправляет пустую форму и показывает ошибки', async () => {
    const onSubmit = jest.fn();
    render(<EntityForm fields={fields} onSubmit={onSubmit} />);

    await userEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(await screen.findAllByText('Поле обязательно')).toHaveLength(2);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('ловит некорректный email', async () => {
    const onSubmit = jest.fn();
    render(<EntityForm fields={fields} onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('FirstName'), 'Ivan');
    await userEvent.type(screen.getByLabelText('Email'), 'ivan@');
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(await screen.findByText('Некорректный email')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('отправляет валидные данные', async () => {
    const onSubmit = jest.fn();
    render(<EntityForm fields={fields} onSubmit={onSubmit} />);

    await userEvent.type(screen.getByLabelText('FirstName'), 'Ivan');
    await userEvent.type(screen.getByLabelText('Email'), 'ivan@gmail.com');
    await userEvent.click(screen.getByRole('button', { name: 'Add' }));

    expect(onSubmit).toHaveBeenCalledWith({ firstName: 'Ivan', email: 'ivan@gmail.com' });
  });
});