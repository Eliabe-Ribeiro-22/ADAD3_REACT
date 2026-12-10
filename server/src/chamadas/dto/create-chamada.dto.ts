import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsInt, Min, ValidateNested } from 'class-validator';

export class CreateChamadaDto {
  @IsString() @MaxLength(60) FAIXA_ETARIA_ALUNOS!: string;
  @IsString() @MaxLength(100) DIVISA_CHAMADA!: string;
  @IsString() @MaxLength(150) PROFESSOR!: string;
}

export class PresencaDto {
  @Type(() => Number) @IsInt() @Min(1) ALUNO_ID!: number;
  @IsIn(['presente','ausente','justificada']) STATUS!: 'presente'|'ausente'|'justificada';
  @IsOptional() @IsString() @MaxLength(255) OBSERVACAO?: string | null;
}

export class UpdatePresencasDto {
  @IsArray() @ArrayMinSize(1) @ValidateNested({ each: true }) @Type(() => PresencaDto)
  PRESENCAS!: PresencaDto[];
}
