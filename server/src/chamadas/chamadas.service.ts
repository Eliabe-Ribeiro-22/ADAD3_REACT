import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { DatabaseService } from '../database/database.service';
import { CreateChamadaDto } from './dto/create-chamada.dto';

@Injectable()
export class ChamadasService {
  constructor(private readonly database: DatabaseService) {}

  findAll(data?: string): Promise<Record<string, unknown>[]> {
    const sql = `SELECT C.*, SUM(CA.STATUS='presente') PRESENTES,
                 SUM(CA.STATUS='ausente') AUSENTES,
                 SUM(CA.STATUS='justificada') JUSTIFICADAS,
                 COUNT(CA.ALUNO_ID) TOTAL
                 FROM CHAMADAS C LEFT JOIN CHAMADAS_ALUNOS CA ON CA.CHAMADA_ID=C.ID
                 WHERE C.ATIVO=TRUE ${data ? 'AND C.DATA_CHAMADA=?' : ''}
                 GROUP BY C.ID ORDER BY C.DATA_CHAMADA DESC,C.ID DESC`;
    return this.database.query(sql, data ? [data] : []);
  }

  async create(dto: CreateChamadaDto): Promise<Record<string, unknown>> {
    const connection = await this.database.getConnection();
    try {
      await connection.beginTransaction();
      const data = new Date().toISOString().slice(0, 10);
      const [result] = await connection.execute(
        'INSERT INTO CHAMADAS (DATA_CHAMADA,FAIXA_ETARIA_ALUNOS,DIVISA_CHAMADA,PROFESSOR) VALUES (?,?,?,?)',
        [data, dto.FAIXA_ETARIA_ALUNOS.trim(), dto.DIVISA_CHAMADA.trim(), dto.PROFESSOR.trim()],
      );
      const id = (result as ResultSetHeader).insertId;
      const [students] = await connection.execute<RowDataPacket[]>(
        'SELECT ID FROM ALUNOS WHERE FAIXA_ETARIA_ALUNO=? AND ATIVO=TRUE',
        [dto.FAIXA_ETARIA_ALUNOS.trim()],
      );
      if (students.length) {
        await connection.execute(
          `INSERT INTO CHAMADAS_ALUNOS (CHAMADA_ID,ALUNO_ID,STATUS)
           SELECT ?,ID,'ausente' FROM ALUNOS
           WHERE FAIXA_ETARIA_ALUNO=? AND ATIVO=TRUE`,
          [id, dto.FAIXA_ETARIA_ALUNOS.trim()],
        );
      }
      await connection.commit();
      return { ID:id, DATA_CHAMADA:data, FAIXA_ETARIA_ALUNOS:dto.FAIXA_ETARIA_ALUNOS, DIVISA_CHAMADA:dto.DIVISA_CHAMADA, PROFESSOR:dto.PROFESSOR, TOTAL_ALUNOS:students.length };
    } catch (error) { await connection.rollback(); throw error; }
    finally { connection.release(); }
  }

  async update(id: number, dto: CreateChamadaDto): Promise<{ message: string }> {
    const result = await this.database.execute(
      'UPDATE CHAMADAS SET FAIXA_ETARIA_ALUNOS=?,DIVISA_CHAMADA=?,PROFESSOR=? WHERE ID=? AND ATIVO=TRUE',
      [dto.FAIXA_ETARIA_ALUNOS.trim(), dto.DIVISA_CHAMADA.trim(), dto.PROFESSOR.trim(), id],
    );
    if (!result.affectedRows) throw new NotFoundException('Chamada ativa não encontrada.');
    return { message: 'Chamada atualizada. A data foi preservada.' };
  }

  async inactivate(id: number): Promise<{ message: string }> {
    const result = await this.database.execute('UPDATE CHAMADAS SET ATIVO=FALSE WHERE ID=? AND ATIVO=TRUE', [id]);
    if (!result.affectedRows) throw new NotFoundException('Chamada ativa não encontrada.');
    return { message: 'Chamada inativada. Histórico e presenças foram preservados.' };
  }

  findStudents(id: number): Promise<Record<string, unknown>[]> {
    return this.database.query(
      `SELECT CA.CHAMADA_ID,CA.ALUNO_ID,A.NOME_ALUNO,CA.STATUS,CA.OBSERVACAO
       FROM CHAMADAS_ALUNOS CA INNER JOIN ALUNOS A ON A.ID=CA.ALUNO_ID
       WHERE CA.CHAMADA_ID=? ORDER BY A.NOME_ALUNO`, [id]);
  }

  async updateAttendance(id: number, dto: any): Promise<{ message: string }> {
    const connection = await this.database.getConnection();
    try {
      await connection.beginTransaction();
      for (const presenca of dto.PRESENCAS) {
        const [result] = await connection.execute(
          'UPDATE CHAMADAS_ALUNOS SET STATUS=?,OBSERVACAO=? WHERE CHAMADA_ID=? AND ALUNO_ID=?',
          [presenca.STATUS, presenca.OBSERVACAO || null, id, presenca.ALUNO_ID],
        );
        if (!(result as ResultSetHeader).affectedRows) throw new BadRequestException('Aluno não pertence a esta chamada.');
      }
      await connection.commit();
      return { message: 'Presenças atualizadas.' };
    } catch (error) { await connection.rollback(); throw error; }
    finally { connection.release(); }
  }
}
