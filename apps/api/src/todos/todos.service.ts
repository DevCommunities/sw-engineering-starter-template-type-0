import { Injectable } from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { Todo } from './types';

/**
 * YOUR JOB:
 *
 * 1. Set up the database layer yourself: install Prisma, write
 *    `prisma/schema.prisma` with a Todo model (id, title, completed,
 *    createdAt, updatedAt), generate the client, and provide the client
 *    to this service (e.g. a PrismaService injected via DI).
 * 2. Implement every method below. The tests in `todos.service.spec.ts`
 *    and `todos.controller.spec.ts` are the specification. Make them pass.
 *
 * The tests mock a Prisma-style client, so if your database client
 * exposes `todo.create / findMany / findUnique / update / delete`,
 * you can pass the tests with a straightforward implementation.
 */
@Injectable()
export class TodosService {
  // TODO: replace `unknown` with your generated PrismaClient type.
  constructor(private readonly prisma: unknown) {}

  create(_dto: CreateTodoDto): Promise<Todo> {
    throw new Error('NOT_IMPLEMENTED');
  }

  findAll(): Promise<Todo[]> {
    throw new Error('NOT_IMPLEMENTED');
  }

  findOne(_id: string): Promise<Todo> {
    throw new Error('NOT_IMPLEMENTED');
  }

  update(_id: string, _dto: UpdateTodoDto): Promise<Todo> {
    throw new Error('NOT_IMPLEMENTED');
  }

  remove(_id: string): Promise<void> {
    throw new Error('NOT_IMPLEMENTED');
  }
}
