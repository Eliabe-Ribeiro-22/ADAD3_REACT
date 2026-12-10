import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { AlunosService } from './alunos.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';

@Controller('alunos')
export class AlunosController {
  constructor(private readonly service: AlunosService) {}

  @Get()
  findAll(@Query('nome') nome?: string) {
    return this.service.findAll(nome);
  }

  @Post()
  create(@Body() dto: CreateAlunoDto) {
    return this.service.create(dto);
  }

  @Put(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateAlunoDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  inactivate(@Param('id', ParseIntPipe) id: number) {
    return this.service.inactivate(id);
  }
}
