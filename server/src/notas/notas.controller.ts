import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { CreateNotaDto } from './dto/create-nota.dto';
import { NotasService } from './notas.service';

@Controller('notas')
export class NotasController {
  constructor(private readonly service: NotasService) {}
  @Get() findAll(@Query('data') data?: string) { return this.service.findAll(data); }
  @Post() create(@Body() dto: CreateNotaDto) { return this.service.create(dto); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateNotaDto) { return this.service.update(id, dto); }
  @Delete(':id') inactivate(@Param('id', ParseIntPipe) id: number) { return this.service.inactivate(id); }
}
