import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateAlunoDto } from './dto/create-aluno.dto';

@Injectable()
export class AlunosService {
  constructor(private readonly database: DatabaseService) {}

  findAll(nome?: string): Promise<Record<string, unknown>[]> {
    const sql = nome
      ? `SELECT * FROM ALUNOS WHERE ATIVO = TRUE AND NOME_ALUNO LIKE ? ORDER BY NOME_ALUNO`
      : `SELECT * FROM ALUNOS WHERE ATIVO = TRUE ORDER BY NOME_ALUNO`;
    return this.database.query(sql, nome ? [`%${nome}%`] : []);
  }

  async create(dto: CreateAlunoDto): Promise<Record<string, unknown>> {
    try {
      const result = await this.database.execute(
        `INSERT INTO ALUNOS (NOME_ALUNO, FAIXA_ETARIA_ALUNO, ENDERECO_ALUNO, DATA_NASCIMENTO_ALUNO, CELULAR_ALUNO, EMAIL_ALUNO)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [dto.NOME_ALUNO.trim(), dto.FAIXA_ETARIA_ALUNO.trim(), dto.ENDERECO_ALUNO || null,
         dto.DATA_NASCIMENTO_ALUNO || null, dto.CELULAR_ALUNO || null, dto.EMAIL_ALUNO || null],
      );
      const rows = await this.database.query('SELECT * FROM ALUNOS WHERE ID = ?', [result.insertId]);
      return rows[0] as Record<string, unknown>;
    } catch (error) {
      if ((error as { code?: string }).code === 'ER_DUP_ENTRY') throw new ConflictException('Este e-mail já está cadastrado.');
      throw error;
    }
  }

  async update(id: number, dto: CreateAlunoDto): Promise<{ message: string }> {
    const result = await this.database.execute(
      `UPDATE ALUNOS SET NOME_ALUNO=?, FAIXA_ETARIA_ALUNO=?, ENDERECO_ALUNO=?,
       DATA_NASCIMENTO_ALUNO=?, CELULAR_ALUNO=?, EMAIL_ALUNO=? WHERE ID=? AND ATIVO=TRUE`,
      [dto.NOME_ALUNO.trim(), dto.FAIXA_ETARIA_ALUNO.trim(), dto.ENDERECO_ALUNO || null,
       dto.DATA_NASCIMENTO_ALUNO || null, dto.CELULAR_ALUNO || null, dto.EMAIL_ALUNO || null, id],
    );
    if (!result.affectedRows) throw new NotFoundException('Aluno ativo não encontrado.');
    return { message: 'Aluno atualizado.' };
  }

  async inactivate(id: number): Promise<{ message: string }> {
    const result = await this.database.execute('UPDATE ALUNOS SET ATIVO=FALSE WHERE ID=? AND ATIVO=TRUE', [id]);
    if (!result.affectedRows) throw new NotFoundException('Aluno ativo não encontrado.');
    return { message: 'Aluno inativado. O histórico foi preservado.' };
  }
}
