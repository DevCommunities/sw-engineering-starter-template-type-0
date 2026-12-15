import { NotFoundException } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { TodosService } from './todos.service';
import { Todo } from './types';

/** Minimal Prisma-style client mock: only the `todo` delegate is needed. */
type PrismaMock = { todo: Record<string, jest.Mock> };

const todo = (overrides: Partial<Todo> = {}): Todo => ({
  id: '3f2504e0-4f89-11d3-9a0c-0305e82c3301',
  title: 'buy milk',
  completed: false,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
  ...overrides,
});

/**
 * Mimics the error Prisma throws when a record is not found.
 * Hint: match on `code === 'P2025'` — that works against the real
 * Prisma client too (PrismaClientKnownRequestError has a `code` field).
 */
const prismaNotFound = (): Error =>
  Object.assign(new Error('Record not found'), {
    name: 'PrismaClientKnownRequestError',
    code: 'P2025',
  });

describe('TodosService', () => {
  let service: TodosService;
  let prisma: PrismaMock;

  beforeEach(() => {
    prisma = {
      todo: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };
    // Instantiated directly: the database client is the first constructor
    // argument, however you end up providing it (DI or not).
    service = new TodosService(prisma);
  });

  describe('create', () => {
    it('creates a todo with the given title', async () => {
      const dto: CreateTodoDto = { title: 'buy milk' };
      const expected = todo();
      prisma.todo.create.mockResolvedValue(expected);

      await expect(service.create(dto)).resolves.toEqual(expected);
      expect(prisma.todo.create).toHaveBeenCalledTimes(1);
      expect(prisma.todo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ title: 'buy milk', completed: false }),
        }),
      );
    });

    it('creates a completed todo when completed=true', async () => {
      const dto: CreateTodoDto = { title: 'buy milk', completed: true };
      const expected = todo({ completed: true });
      prisma.todo.create.mockResolvedValue(expected);

      await expect(service.create(dto)).resolves.toEqual(expected);
      expect(prisma.todo.create).toHaveBeenCalledWith(
        expect.objectContaining({
          data: expect.objectContaining({ title: 'buy milk', completed: true }),
        }),
      );
    });
  });

  describe('findAll', () => {
    it('returns all todos', async () => {
      const expected = [todo(), todo({ id: '3f2504e0-4f89-11d3-9a0c-0305e82c3302' })];
      prisma.todo.findMany.mockResolvedValue(expected);

      await expect(service.findAll()).resolves.toEqual(expected);
    });
  });

  describe('findOne', () => {
    it('returns the todo when it exists', async () => {
      const expected = todo();
      prisma.todo.findUnique.mockResolvedValue(expected);

      await expect(service.findOne(expected.id)).resolves.toEqual(expected);
      expect(prisma.todo.findUnique).toHaveBeenCalledWith(
        expect.objectContaining({ where: expect.objectContaining({ id: expected.id }) }),
      );
    });

    it('throws NotFoundException when it does not exist', async () => {
      prisma.todo.findUnique.mockResolvedValue(null);

      await expect(
        service.findOne('3f2504e0-4f89-11d3-9a0c-0305e82c3301'),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('updates the todo when it exists', async () => {
      const expected = todo({ completed: true });
      prisma.todo.update.mockResolvedValue(expected);

      await expect(
        service.update(expected.id, { completed: true }),
      ).resolves.toEqual(expected);
      expect(prisma.todo.update).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({ id: expected.id }),
          data: expect.objectContaining({ completed: true }),
        }),
      );
    });

    it('throws NotFoundException when it does not exist', async () => {
      prisma.todo.update.mockRejectedValue(prismaNotFound());

      await expect(
        service.update('3f2504e0-4f89-11d3-9a0c-0305e82c3301', { title: 'x' }),
      ).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('deletes the todo when it exists and resolves void', async () => {
      prisma.todo.delete.mockResolvedValue(todo());

      await expect(
        service.remove('3f2504e0-4f89-11d3-9a0c-0305e82c3301'),
      ).resolves.toBeUndefined();
      expect(prisma.todo.delete).toHaveBeenCalledWith(
        expect.objectContaining({
          where: expect.objectContaining({ id: '3f2504e0-4f89-11d3-9a0c-0305e82c3301' }),
        }),
      );
    });

    it('throws NotFoundException when it does not exist', async () => {
      prisma.todo.delete.mockRejectedValue(prismaNotFound());

      await expect(
        service.remove('3f2504e0-4f89-11d3-9a0c-0305e82c3301'),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
