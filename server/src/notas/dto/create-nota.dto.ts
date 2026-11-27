import { IsDateString, IsInt, IsNumber, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class CreateNotaDto {
  @IsString() @MaxLength(60) FAIXA!: string;
  @IsInt() @Min(1) ALUNO_ID!: number;
  @IsNumber({ maxDecimalPlaces: 2 }) @Min(0) @Max(100) VALOR_NOTA!: number;
  @IsOptional() @IsDateString() DATA_NOTA?: string;
}
