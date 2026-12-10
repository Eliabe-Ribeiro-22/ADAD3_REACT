import { Module } from '@nestjs/common';
import { AlunosModule } from './alunos/alunos.module';
import { ChamadasModule } from './chamadas/chamadas.module';
import { DatabaseModule } from './database/database.module';
import { NotasModule } from './notas/notas.module';

@Module({ imports: [DatabaseModule, AlunosModule, NotasModule, ChamadasModule] })
export class AppModule {}
