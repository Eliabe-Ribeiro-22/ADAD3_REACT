import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query } from '@nestjs/common';
import { CreateChamadaDto } from './dto/create-chamada.dto';
import { UpdatePresencasDto } from './dto/update-presencas.dto';
import { ChamadasService } from './chamadas.service';

@Controller('chamadas')
export class ChamadasController {
  constructor(private readonly service: ChamadasService) {}
  @Get() findAll(@Query('data') data?: string) { return this.service.findAll(data); }
  @Post() create(@Body() dto: CreateChamadaDto) { return this.service.create(dto); }
  @Put(':id') update(@Param('id', ParseIntPipe) id: number, @Body() dto: CreateChamadaDto) { return this.service.update(id, dto); }
  @Delete(':id') inactivate(@Param('id', ParseIntPipe) id: number) { return this.service.inactivate(id); }
  @Get(':id/alunos') findStudents(@Param('id', ParseIntPipe) id: number) { return this.service.findStudents(id); }
  @Put(':id/presencas') updateAttendance(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePresencasDto) { return this.service.updateAttendance(id, dto); }
}
