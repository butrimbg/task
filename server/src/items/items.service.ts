import { Injectable } from '@nestjs/common';
import { Task } from './task.interface';

@Injectable()
export class ItemsService {
  private items: Task[] = [];

  findAll(): Task[] {
    return this.items;
  }

  create(title: string): Task {
    const task: Task = {
      id: String(Date.now()) + '-' + Math.floor(Math.random() * 1000),
      title: title.trim(),
    };
    this.items.push(task);
    return task;
  }
}
