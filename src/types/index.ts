export interface Aluno {
  ID: number;
  NOME_ALUNO: string;
  FAIXA_ETARIA_ALUNO: string;
  ENDERECO_ALUNO?: string | null;
  DATA_NASCIMENTO_ALUNO?: string | null;
  CELULAR_ALUNO?: string | null;
  EMAIL_ALUNO?: string | null;
  ATIVO: boolean;
  CRIADO_EM?: string;
}

export interface Nota {
  ID: number;
  FAIXA: string;
  ALUNO_ID: number;
  NOME_ALUNO?: string;
  VALOR_NOTA: number | string;
  DATA_NOTA: string;
  ATIVO: boolean;
}

export type StatusPresenca = 'presente' | 'ausente' | 'justificada';

export interface Chamada {
  ID: number;
  DATA_CHAMADA: string;
  FAIXA_ETARIA_ALUNOS: string;
  DIVISA_CHAMADA: string;
  PROFESSOR: string;
  ATIVO: boolean;
  PRESENTES?: number;
  AUSENTES?: number;
  JUSTIFICADAS?: number;
  TOTAL?: number;
}

export interface Presenca {
  CHAMADA_ID: number;
  ALUNO_ID: number;
  NOME_ALUNO: string;
  STATUS: StatusPresenca;
  OBSERVACAO?: string | null;
}

export interface PresencaParaSalvar {
  ALUNO_ID: number;
  STATUS: StatusPresenca;
  OBSERVACAO?: string | null;
}
