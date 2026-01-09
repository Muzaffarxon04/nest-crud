import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './entities/todo.entity';
import { CreateTodoDto } from './dto/create-todo.dto';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todoRepo: Repository<Todo>,
  ) {}

  async create(dto: CreateTodoDto): Promise<Todo> {
    return this.todoRepo.save(this.todoRepo.create(dto));
  }

  async findAll(): Promise<Todo[]> {
    return this.todoRepo.find();
  }

  async findOne(id: number): Promise<Todo | null> {
    return this.todoRepo.findOneBy({ id });
  }

  async update(
    id: number,
    completed: boolean,
    title: string,
  ): Promise<Todo | null> {
    await this.todoRepo.update(id, { completed, title });
    return this.todoRepo.findOneBy({ id });
  }

  async remove(id: number): Promise<import('typeorm').DeleteResult> {
    return this.todoRepo.delete(id);
  }
}
