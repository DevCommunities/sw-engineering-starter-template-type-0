import { NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Test } from '@nestjs/testing';
import { Todo } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { TodosService } from './todos.service';

/** The error Prisma throws when a record is not found (P2025). */
const prismaNotFound = (): Prisma.PrismaClientKnownRequestError =>
  new Prisma.PrismaClientKnownRequestError('Record not found', {
    code: 'P2025',
    clientVersion: 'test',
  });

const todo = (overrides: Partial<Todo> = {}): Todo => ({
  id: '3f2504e0-4f89-11d3-9a0c-0305e82c3301',
  title: 'buy milk',
  completed: false,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
  ...overrides,
});

describe('TodosService', () => {
  let service: TodosService;
  let prisma: { todo: Record<string, jest.Mock> };

  beforeEach(async () => {
    prisma = {
      todo: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };
    const moduleRef = await Test.createTestingModule({
      providers: [
        TodosService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();
    service = moduleRef.get(TodosService);
  });

  describe('create', () => {
    it('creates a todo with the given title', async () => {
      const dto: CreateTodoDto = { title: 'buy milk' };
      const expected = todo();
      prisma.todo.create.mockResolvedValue(expected);

      await expect(service.create(dto)).resolves.toEqual(expected);
      expect(prisma.todo.create).toHaveBeenCalledWith({
        data: { title: 'buy milk', completed: false },
      });
    });

    it('creates a completed todo when completed=true', async () => {
      const dto: CreateTodoDto = { title: 'buy milk', completed: true };
      const expected = todo({ completed: true });
      prisma.todo.create.mockResolvedValue(expected);

      await expect(service.create(dto)).resolves.toEqual(expected);
      expect(prisma.todo.create).toHaveBeenCalledWith({
        data: { title: 'buy milk', completed: true },
      });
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
      expect(prisma.todo.findUnique).toHaveBeenCalledWith({
        where: { id: expected.id },
      });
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
      expect(prisma.todo.update).toHaveBeenCalledWith({
        where: { id: expected.id },
        data: { completed: true },
      });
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
      expect(prisma.todo.delete).toHaveBeenCalledWith({
        where: { id: '3f2504e0-4f89-11d3-9a0c-0305e82c3301' },
      });
    });

    it('throws NotFoundException when it does not exist', async () => {
      prisma.todo.delete.mockRejectedValue(prismaNotFound());

      await expect(
        service.remove('3f2504e0-4f89-11d3-9a0c-0305e82c3301'),
      ).rejects.toThrow(NotFoundException);
    });
  });
});
