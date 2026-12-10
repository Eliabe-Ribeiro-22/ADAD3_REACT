import { IsDateString, IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateAlunoDto {
  @IsString() @MaxLength(150) NOME_ALUNO!: string;
  @IsString() @MaxLength(60) FAIXA_ETARIA_ALUNO!: string;
  @IsOptional() @IsString() @MaxLength(255) ENDERECO_ALUNO?: string | null;
  @IsOptional() @IsDateString() DATA_NASCIMENTO_ALUNO?: string | null;
  @IsOptional() @IsString() @MaxLength(30) CELULAR_ALUNO?: string | null;
  @IsOptional() @IsEmail() @MaxLength(190) EMAIL_ALUNO?: string | null;
}
