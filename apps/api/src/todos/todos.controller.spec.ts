import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Todo } from '@prisma/client';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';

const todo = (overrides: Partial<Todo> = {}): Todo => ({
  id: '3f2504e0-4f89-11d3-9a0c-0305e82c3301',
  title: 'buy milk',
  completed: false,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
  ...overrides,
});

describe('TodosController', () => {
  let controller: TodosController;
  let service: { create: jest.Mock; findAll: jest.Mock; findOne: jest.Mock; update: jest.Mock; remove: jest.Mock };

  beforeEach(async () => {
    service = {
      create: jest.fn(),
      findAll: jest.fn(),
      findOne: jest.fn(),
      update: jest.fn(),
      remove: jest.fn(),
    };
    const moduleRef = await Test.createTestingModule({
      controllers: [TodosController],
      providers: [{ provide: TodosService, useValue: service }],
    }).compile();
    controller = moduleRef.get(TodosController);
  });

  it('create() delegates to service.create', async () => {
    const expected = todo();
    service.create.mockResolvedValue(expected);

    await expect(controller.create({ title: 'buy milk' })).resolves.toEqual(
      expected,
    );
    expect(service.create).toHaveBeenCalledWith({ title: 'buy milk' });
  });

  it('findAll() delegates to service.findAll', async () => {
    const expected = [todo()];
    service.findAll.mockResolvedValue(expected);

    await expect(controller.findAll()).resolves.toEqual(expected);
  });

  it('findOne() delegates to service.findOne', async () => {
    const expected = todo();
    service.findOne.mockResolvedValue(expected);

    await expect(controller.findOne(expected.id)).resolves.toEqual(expected);
    expect(service.findOne).toHaveBeenCalledWith(expected.id);
  });

  it('update() delegates to service.update', async () => {
    const expected = todo({ completed: true });
    service.update.mockResolvedValue(expected);

    await expect(
      controller.update(expected.id, { completed: true }),
    ).resolves.toEqual(expected);
    expect(service.update).toHaveBeenCalledWith(expected.id, {
      completed: true,
    });
  });

  it('remove() delegates to service.remove', async () => {
    service.remove.mockResolvedValue(undefined);

    await expect(
      controller.remove('3f2504e0-4f89-11d3-9a0c-0305e82c3301'),
    ).resolves.toBeUndefined();
    expect(service.remove).toHaveBeenCalledWith(
      '3f2504e0-4f89-11d3-9a0c-0305e82c3301',
    );
  });

  it('propagates NotFoundException from the service', async () => {
    service.findOne.mockRejectedValue(new NotFoundException());

    await expect(
      controller.findOne('3f2504e0-4f89-11d3-9a0c-0305e82c3301'),
    ).rejects.toThrow(NotFoundException);
  });
});
