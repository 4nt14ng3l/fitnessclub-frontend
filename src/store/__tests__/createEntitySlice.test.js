import { configureStore } from '@reduxjs/toolkit';
import { createEntitySlice } from '../createEntitySlice';

describe('createEntitySlice (async thunks + mock fetch)', () => {
  beforeEach(() => {
    global.fetch = jest.fn().mockRejectedValue(new Error('Network error')); // мокаем сеть
  });
  afterEach(() => jest.restoreAllMocks());

  it('fetchItems кладёт ответ сервера в стейт', async () => {
    const serverData = [{ id: 1, firstName: 'Ivan', lastName: 'Petrov' }];
    global.fetch.mockResolvedValueOnce({ ok: true, json: async () => serverData });

    const entity = createEntitySlice('users', '/api/users', []);
    const store = configureStore({ reducer: { users: entity.reducer } });

    await store.dispatch(entity.actions.fetchItems());

    expect(entity.selectors.selectItems(store.getState())).toEqual(serverData);
    expect(entity.selectors.selectStatus(store.getState()).loading).toBe(false);
  });

  it('fetchItems при сетевой ошибке откатывается на мок-данные', async () => {
    const mockData = [{ id: 1, title: 'CrossFit', hall: 'Hall #1', time: '18:00' }];
    const entity = createEntitySlice('workouts', '/api/workouts', mockData);
    const store = configureStore({ reducer: { workouts: entity.reducer } });

    await store.dispatch(entity.actions.fetchItems());

    expect(entity.selectors.selectItems(store.getState())).toEqual(mockData);
  });

  it('deleteItem подсвечивает deletingId, потом удаляет элемент', async () => {
    const entity = createEntitySlice('users', '/api/users', [{ id: 1 }, { id: 2 }]);
    const store = configureStore({ reducer: { users: entity.reducer } });
    await store.dispatch(entity.actions.fetchItems());

    const promise = store.dispatch(entity.actions.deleteItem(1));
    expect(entity.selectors.selectStatus(store.getState()).deletingId).toBe(1);

    await promise;
    expect(entity.selectors.selectItems(store.getState()).map((u) => u.id)).toEqual([2]);
  });

  it('addItem добавляет элемент с новым id', async () => {
    const entity = createEntitySlice('users', '/api/users', [{ id: 1, firstName: 'A' }]);
    const store = configureStore({ reducer: { users: entity.reducer } });
    await store.dispatch(entity.actions.fetchItems());

    await store.dispatch(entity.actions.addItem({ firstName: 'B', lastName: 'C' }));

    const items = entity.selectors.selectItems(store.getState());
    expect(items).toHaveLength(2);
    expect(items[1]).toMatchObject({ firstName: 'B', id: 2 });
  });
});