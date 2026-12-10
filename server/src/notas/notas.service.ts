import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateNotaDto } from './dto/create-nota.dto';

@Injectable()
export class NotasService {
  constructor(private readonly database: DatabaseService) {}

  findAll(data?: string): Promise<Record<string, unknown>[]> {
    const sql = `SELECT N.ID,N.FAIXA,N.ALUNO_ID,A.NOME_ALUNO,N.VALOR_NOTA,N.DATA_NOTA
                 FROM NOTAS N INNER JOIN ALUNOS A ON A.ID=N.ALUNO_ID
                 WHERE N.ATIVO=TRUE ${data ? 'AND N.DATA_NOTA=?' : ''}
                 ORDER BY N.DATA_NOTA DESC,N.ID DESC`;
    return this.database.query(sql, data ? [data] : []);
  }

  async create(dto: CreateNotaDto): Promise<Record<string, unknown>> {
    const value = Number(dto.VALOR_NOTA);
    if (value < 0 || value > 100) throw new BadRequestException('A nota deve estar entre 0 e 100.');
    const result = await this.database.execute(
      'INSERT INTO NOTAS (FAIXA,ALUNO_ID,VALOR_NOTA,DATA_NOTA) VALUES (?,?,?,?)',
      [dto.FAIXA.trim(), dto.ALUNO_ID, value, dto.DATA_NOTA || new Date().toISOString().slice(0, 10)],
    );
    const rows = await this.database.query('SELECT * FROM NOTAS WHERE ID=?', [result.insertId]);
    return rows[0] as Record<string, unknown>;
  }

  async update(id: number, dto: CreateNotaDto): Promise<{ message: string }> {
    const value = Number(dto.VALOR_NOTA);
    if (value < 0 || value > 100) throw new BadRequestException('A nota deve estar entre 0 e 100.');
    const result = await this.database.execute(
      'UPDATE NOTAS SET FAIXA=?,ALUNO_ID=?,VALOR_NOTA=?,DATA_NOTA=? WHERE ID=? AND ATIVO=TRUE',
      [dto.FAIXA.trim(), dto.ALUNO_ID, value, dto.DATA_NOTA, id],
    );
    if (!result.affectedRows) throw new NotFoundException('Nota ativa não encontrada.');
    return { message: 'Nota atualizada.' };
  }

  async inactivate(id: number): Promise<{ message: string }> {
    const result = await this.database.execute('UPDATE NOTAS SET ATIVO=FALSE WHERE ID=? AND ATIVO=TRUE', [id]);
    if (!result.affectedRows) throw new NotFoundException('Nota ativa não encontrada.');
    return { message: 'Nota inativada.' };
  }
}
