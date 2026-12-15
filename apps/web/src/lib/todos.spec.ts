import { fetchTodos } from './todos';

describe('fetchTodos', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('GETs the API and returns the parsed todos', async () => {
    const todos = [
      { id: '1', title: 'buy milk', completed: false, createdAt: '', updatedAt: '' },
    ];
    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => todos,
    } as Response);

    await expect(fetchTodos()).resolves.toEqual(todos);
    expect(global.fetch).toHaveBeenCalledWith('http://localhost:3001/todos');
  });

  it('throws when the API responds with an error status', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({
      ok: false,
      status: 500,
    } as Response);

    await expect(fetchTodos()).rejects.toThrow('GET /todos failed: 500');
  });
});
