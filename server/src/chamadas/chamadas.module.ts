import { Module } from '@nestjs/common';
import { DatabaseModule } from '../database/database.module';
import { ChamadasController } from './chamadas.controller';
import { ChamadasService } from './chamadas.service';

@Module({ imports: [DatabaseModule], controllers: [ChamadasController], providers: [ChamadasService] })
export class ChamadasModule {}
