import type { Aluno, Chamada, Nota, Presenca, PresencaParaSalvar } from '../types';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => null) as { message?: string | string[] } | null;
    const message = Array.isArray(body?.message) ? body.message.join(', ') : body?.message;
    throw new Error(message ?? `Erro HTTP ${response.status}`);
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

export const api = {
  alunos: {
    listar: (nome?: string) => request<Aluno[]>(`/alunos${nome ? `?nome=${encodeURIComponent(nome)}` : ''}`),
    criar: (dados: Record<string, unknown>) => request<Aluno>('/alunos', { method: 'POST', body: JSON.stringify(dados) }),
    atualizar: (id: number, dados: Record<string, unknown>) => request<{ message: string }>(`/alunos/${id}`, { method: 'PUT', body: JSON.stringify(dados) }),
    inativar: (id: number) => request<{ message: string }>(`/alunos/${id}`, { method: 'DELETE' }),
  },
  notas: {
    listar: (data?: string) => request<Nota[]>(`/notas${data ? `?data=${encodeURIComponent(data)}` : ''}`),
    criar: (dados: Record<string, unknown>) => request<Nota>('/notas', { method: 'POST', body: JSON.stringify(dados) }),
    atualizar: (id: number, dados: Record<string, unknown>) => request<{ message: string }>(`/notas/${id}`, { method: 'PUT', body: JSON.stringify(dados) }),
    inativar: (id: number) => request<{ message: string }>(`/notas/${id}`, { method: 'DELETE' }),
  },
  chamadas: {
    listar: (data?: string) => request<Chamada[]>(`/chamadas${data ? `?data=${encodeURIComponent(data)}` : ''}`),
    criar: (dados: Record<string, unknown>) => request<Chamada & { TOTAL_ALUNOS: number }>('/chamadas', { method: 'POST', body: JSON.stringify(dados) }),
    atualizar: (id: number, dados: Record<string, unknown>) => request<{ message: string }>(`/chamadas/${id}`, { method: 'PUT', body: JSON.stringify(dados) }),
    inativar: (id: number) => request<{ message: string }>(`/chamadas/${id}`, { method: 'DELETE' }),
    listarPresencas: (id: number) => request<Presenca[]>(`/chamadas/${id}/alunos`),
    atualizarPresencas: (id: number, presencas: PresencaParaSalvar[]) => request<{ message: string }>(`/chamadas/${id}/presencas`, { method: 'PUT', body: JSON.stringify({ PRESENCAS: presencas }) }),
  },
};
