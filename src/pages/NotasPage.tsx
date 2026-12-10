import { useEffect, useState, type FormEvent } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import PageHeader from '../components/PageHeader';
import StatusMessage from '../components/StatusMessage';
import { api } from '../services/api';
import type { Aluno, Nota } from '../types';

const inputClass = 'w-full rounded-lg border border-white/25 bg-black px-3 py-2.5 text-sm text-white outline-none focus:border-[#01AFF1]';
function today() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }

export default function NotasPage() {
  const [grades, setGrades] = useState<Nota[]>([]);
  const [students, setStudents] = useState<Aluno[]>([]);
  const [date, setDate] = useState('');
  const [editing, setEditing] = useState<number | null>(null);
  const [studentId, setStudentId] = useState('');
  const [band, setBand] = useState('');
  const [value, setValue] = useState('');
  const [gradeDate, setGradeDate] = useState(today());
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleting, setDeleting] = useState<Nota | null>(null);
  async function refresh(filter = date) { setLoading(true); setError(''); try { setGrades(await api.notas.listar(filter || undefined)); } catch (e) { setError((e as Error).message); } finally { setLoading(false); } }
  useEffect(() => { void Promise.all([api.alunos.listar(), api.notas.listar()]).then(([a, n]) => { setStudents(a); setGrades(n); }).catch((e: Error) => setError(e.message)).finally(() => setLoading(false)); }, []);
  function clearForm() { setEditing(null); setStudentId(''); setBand(''); setValue(''); setGradeDate(today()); }
  function edit(grade: Nota) { setEditing(grade.ID); setStudentId(String(grade.ALUNO_ID)); setBand(grade.FAIXA); setValue(String(grade.VALOR_NOTA)); setGradeDate(grade.DATA_NOTA.slice(0, 10)); }
  async function submit(event: FormEvent) { event.preventDefault(); setSaving(true); setError(''); setSuccess(''); try { const payload = { FAIXA: band, ALUNO_ID: Number(studentId), VALOR_NOTA: Number(value), DATA_NOTA: gradeDate }; if (editing) { await api.notas.atualizar(editing, payload); setSuccess('Nota atualizada.'); } else { await api.notas.criar(payload); setSuccess('Nota cadastrada.'); } clearForm(); await refresh(); } catch (e) { setError((e as Error).message); } finally { setSaving(false); } }
  async function inactivate() { if (!deleting) return; await api.notas.inativar(deleting.ID); setDeleting(null); setSuccess('Nota inativada.'); await refresh(); }
  async function filterSubmit(event: FormEvent) { event.preventDefault(); await refresh(date); }
  return <>
    <PageHeader title="Notas" description="Lance e consulte avaliações. As notas devem estar entre 0 e 100." />
    <div className="grid gap-7 lg:grid-cols-[minmax(280px,360px)_1fr]">
      <form onSubmit={(event) => void submit(event)} className="h-fit rounded-2xl border border-white/20 bg-black p-5 shadow-lg"><h2 className="mb-4 text-lg font-bold">{editing ? 'Editar nota' : 'Lançar nota'}</h2><div className="space-y-3">
        <label className="block text-sm">Aluno *<select className={inputClass} required value={studentId} onChange={(e) => { setStudentId(e.target.value); const selected = students.find((s) => String(s.ID) === e.target.value); if (selected) setBand(selected.FAIXA_ETARIA_ALUNO); }}><option value="">Selecione um aluno</option>{students.map((s) => <option key={s.ID} value={s.ID} className="bg-black">{s.NOME_ALUNO} · {s.FAIXA_ETARIA_ALUNO}</option>)}</select></label>
        <label className="block text-sm">Faixa *<input className={inputClass} required maxLength={60} value={band} onChange={(e) => setBand(e.target.value)} /></label>
        <label className="block text-sm">Nota (0–100) *<input className={inputClass} required type="number" min="0" max="100" step="0.01" value={value} onChange={(e) => setValue(e.target.value)} /></label>
        <label className="block text-sm">Data *<input className={inputClass} required type="date" value={gradeDate} onChange={(e) => setGradeDate(e.target.value)} /></label>
      </div><div className="mt-5 flex gap-2"><button disabled={saving || !students.length} className="flex-1 rounded-lg bg-[#01AFF1] px-4 py-2.5 text-sm font-bold text-black">{saving ? 'Salvando…' : editing ? 'Salvar alterações' : 'Cadastrar nota'}</button>{editing && <button type="button" onClick={clearForm} className="rounded-lg border border-white/25 px-4">Cancelar</button>}</div>{!students.length && <p className="mt-3 text-xs text-amber-200">Cadastre um aluno ativo antes de lançar notas.</p>}</form>
      <section className="min-w-0"><form onSubmit={(e) => void filterSubmit(e)} className="mb-4 flex gap-2"><label className="flex-1 text-sm">Filtrar por data<input className={inputClass} type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label><button className="mt-6 rounded-lg bg-black px-4 font-bold">Filtrar</button><button type="button" className="mt-6 rounded-lg border border-white/25 px-4" onClick={() => { setDate(''); void refresh(''); }}>Todas</button></form><StatusMessage loading={loading} error={error} success={success} empty={!loading && !error && grades.length === 0 ? 'Nenhuma nota encontrada.' : undefined} />
        {!loading && !error && grades.length > 0 && <div className="overflow-x-auto rounded-2xl border border-white/20 bg-black shadow-lg"><table className="w-full min-w-[650px] text-left text-sm"><thead className="bg-white/10 text-xs uppercase text-white/70"><tr><th className="p-4">Aluno</th><th className="p-4">Faixa</th><th className="p-4">Data</th><th className="p-4">Nota</th><th className="p-4">Ações</th></tr></thead><tbody className="divide-y divide-white/10">{grades.map((g) => <tr key={g.ID} className="hover:bg-white/5"><td className="p-4 font-semibold">{g.NOME_ALUNO ?? `Aluno #${g.ALUNO_ID}`}</td><td className="p-4">{g.FAIXA}</td><td className="p-4">{g.DATA_NOTA}</td><td className="p-4 text-lg font-black">{g.VALOR_NOTA}</td><td className="p-4"><div className="flex gap-2"><button onClick={() => edit(g)} className="rounded-md border border-white/25 px-3 py-1.5">Editar</button><button onClick={() => setDeleting(g)} className="rounded-md border border-red-400/50 px-3 py-1.5 text-red-200">Inativar</button></div></td></tr>)}</tbody></table></div>}
      </section>
    </div>
    {deleting && <ConfirmDialog title="Inativar nota?" message={`A nota de ${deleting.NOME_ALUNO ?? `aluno #${deleting.ALUNO_ID}`} será inativada e deixará de aparecer nas consultas.`} onCancel={() => setDeleting(null)} onConfirm={inactivate} />}
  </>;
}
