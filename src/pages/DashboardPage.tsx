import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import StatusMessage from '../components/StatusMessage';
import { api } from '../services/api';
import type { Aluno, Chamada, Nota } from '../types';

function today() { const date = new Date(); return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }

export default function DashboardPage() {
  const [students, setStudents] = useState<Aluno[]>([]);
  const [calls, setCalls] = useState<Chamada[]>([]);
  const [grades, setGrades] = useState<Nota[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  useEffect(() => { Promise.all([api.alunos.listar(), api.chamadas.listar(today()), api.notas.listar()]).then(([a, c, n]) => { setStudents(a); setCalls(c); setGrades(n.slice(0, 5)); }).catch((e: Error) => setError(e.message)).finally(() => setLoading(false)); }, []);
  const cards = [
    { label: 'Alunos ativos', value: students.length, icon: '♙', href: '/alunos' },
    { label: 'Chamadas de hoje', value: calls.length, icon: '✓', href: '/chamadas' },
    { label: 'Notas recentes', value: grades.length, icon: '▤', href: '/notas' },
  ];
  return <>
    <PageHeader title="Visão geral" description="Acompanhe as atividades e acesse rapidamente as áreas da gestão." />
    <StatusMessage loading={loading} error={error} />
    {!loading && !error && <>
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => <Link key={card.label} to={card.href} className="group rounded-2xl border border-white/20 bg-black p-6 shadow-lg transition hover:-translate-y-1 hover:border-white/50"><div className="flex items-center justify-between"><span className="text-sm font-semibold text-white/70">{card.label}</span><span className="grid h-11 w-11 place-items-center rounded-xl bg-[#01AFF1] text-xl font-black text-black">{card.icon}</span></div><p className="mt-5 text-4xl font-black">{card.value}</p><p className="mt-2 text-sm text-white/55 group-hover:text-white">Abrir seção →</p></Link>)}
      </section>
      <section className="mt-8 rounded-2xl border border-white/20 bg-black p-6 shadow-lg"><h2 className="text-lg font-bold">Acesso rápido</h2><div className="mt-4 flex flex-wrap gap-3"><Link className="rounded-lg bg-[#01AFF1] px-4 py-3 text-sm font-bold text-black hover:brightness-110" to="/alunos">Gerenciar alunos</Link><Link className="rounded-lg border border-white/30 px-4 py-3 text-sm font-bold hover:bg-white/10" to="/notas">Lançar nota</Link><Link className="rounded-lg border border-white/30 px-4 py-3 text-sm font-bold hover:bg-white/10" to="/chamadas">Criar chamada</Link></div></section>
      <section className="mt-8 rounded-2xl border border-white/20 bg-black p-6 shadow-lg"><h2 className="text-lg font-bold">Notas recentes</h2>{grades.length ? <div className="mt-4 divide-y divide-white/10">{grades.map((grade) => <div key={grade.ID} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span>{grade.NOME_ALUNO ?? `Aluno #${grade.ALUNO_ID}`} · {grade.FAIXA}</span><span className="font-bold">{grade.VALOR_NOTA} <span className="font-normal text-white/60">({grade.DATA_NOTA})</span></span></div>)}</div> : <p className="mt-3 text-sm text-white/60">Nenhuma nota cadastrada.</p>}</section>
    </>}
  </>;
}
