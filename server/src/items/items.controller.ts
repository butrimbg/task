import { Body, Controller, Get, Post } from '@nestjs/common';
import { ItemsService } from './items.service';

@Controller('items')
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get()
  findAll() {
    return this.itemsService.findAll();
  }

  @Post()
  create(@Body() body: { title?: string }) {
    const title = (body?.title ?? '').trim();
    if (!title) {
      // база не требует обработки пустых значений,
      // но простая защита не помешает
      return { error: 'title is required' };
    }
    return this.itemsService.create(title);
  }
}
