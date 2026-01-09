import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { TodosService } from './todos.service';
import { CreateTodoDto } from './dto/create-todo.dto';
import { Todo } from './entities/todo.entity';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Post()
  async create(@Body() dto: CreateTodoDto): Promise<Todo> {
    return this.todosService.create(dto);
  }

  @Get()
  async findAll(): Promise<Todo[]> {
    return this.todosService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Todo | null> {
    return this.todosService.findOne(+id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: number,
    @Body('completed') completed: boolean,
    @Body('title') title: string,
  ): Promise<Todo | null> {
    return this.todosService.update(+id, completed, title);
  }

  @Delete(':id')
  async remove(@Param('id') id: number) {
    return this.todosService.remove(+id);
  }
}
