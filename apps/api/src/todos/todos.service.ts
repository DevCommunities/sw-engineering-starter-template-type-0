import { Injectable } from '@nestjs/common';
import { Todo } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';

/**
 * YOUR JOB: implement every method below using `this.prisma.todo.*`.
 *
 * The tests in `todos.service.spec.ts` and `todos.controller.spec.ts`
 * are the specification. Make them pass.
 */
@Injectable()
export class TodosService {
  constructor(private readonly prisma: PrismaService) {}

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
