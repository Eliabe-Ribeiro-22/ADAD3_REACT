import { useEffect, useState, type FormEvent } from 'react';
import ConfirmDialog from '../components/ConfirmDialog';
import PageHeader from '../components/PageHeader';
import StatusMessage from '../components/StatusMessage';
import { api } from '../services/api';
import type { Aluno } from '../types';

const blank = { NOME_ALUNO: '', FAIXA_ETARIA_ALUNO: '', ENDERECO_ALUNO: '', DATA_NASCIMENTO_ALUNO: '', CELULAR_ALUNO: '', EMAIL_ALUNO: '' };
const inputClass = 'w-full rounded-lg border border-white/25 bg-black px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#01AFF1]';

export default function AlunosPage() {
  const [students, setStudents] = useState<Aluno[]>([]);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [deleting, setDeleting] = useState<Aluno | null>(null);

  async function refresh(query = search) { setLoading(true); setError(''); try { setStudents(await api.alunos.listar(query)); } catch (e) { setError((e as Error).message); } finally { setLoading(false); } }
  useEffect(() => { void refresh(''); }, []);
  function updateField(key: keyof typeof blank, value: string) { setForm((current) => ({ ...current, [key]: value })); }
  function edit(student: Aluno) { setEditing(student.ID); setForm({ NOME_ALUNO: student.NOME_ALUNO, FAIXA_ETARIA_ALUNO: student.FAIXA_ETARIA_ALUNO, ENDERECO_ALUNO: student.ENDERECO_ALUNO ?? '', DATA_NASCIMENTO_ALUNO: student.DATA_NASCIMENTO_ALUNO?.slice(0, 10) ?? '', CELULAR_ALUNO: student.CELULAR_ALUNO ?? '', EMAIL_ALUNO: student.EMAIL_ALUNO ?? '' }); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  function reset() { setForm(blank); setEditing(null); }
  async function submit(event: FormEvent) { event.preventDefault(); setSaving(true); setError(''); setSuccess(''); try { const payload = { ...form, ENDERECO_ALUNO: form.ENDERECO_ALUNO || null, DATA_NASCIMENTO_ALUNO: form.DATA_NASCIMENTO_ALUNO || null, CELULAR_ALUNO: form.CELULAR_ALUNO || null, EMAIL_ALUNO: form.EMAIL_ALUNO || null }; if (editing) { await api.alunos.atualizar(editing, payload); setSuccess('Aluno atualizado com sucesso.'); } else { await api.alunos.criar(payload); setSuccess('Aluno cadastrado com sucesso.'); } reset(); await refresh(); } catch (e) { setError((e as Error).message); } finally { setSaving(false); } }
  async function inactivate() { if (!deleting) return; await api.alunos.inativar(deleting.ID); setDeleting(null); setSuccess('Aluno inativado; o histórico foi preservado.'); await refresh(); }
  async function searchSubmit(event: FormEvent) { event.preventDefault(); await refresh(search); }

  return <>
    <PageHeader title="Alunos" description="Cadastre, pesquise e mantenha os dados dos alunos." />
    <div className="grid gap-7 lg:grid-cols-[minmax(280px,360px)_1fr]">
      <form onSubmit={(event) => void submit(event)} className="h-fit rounded-2xl border border-white/20 bg-black p-5 shadow-lg"><h2 className="mb-4 text-lg font-bold">{editing ? 'Editar aluno' : 'Cadastrar aluno'}</h2><div className="space-y-3">
        <label className="block text-sm">Nome *<input className={inputClass} required maxLength={150} value={form.NOME_ALUNO} onChange={(e) => updateField('NOME_ALUNO', e.target.value)} /></label>
        <label className="block text-sm">Faixa etária *<input className={inputClass} required maxLength={60} placeholder="Ex.: Infantil" value={form.FAIXA_ETARIA_ALUNO} onChange={(e) => updateField('FAIXA_ETARIA_ALUNO', e.target.value)} /></label>
        <label className="block text-sm">Endereço<input className={inputClass} maxLength={255} value={form.ENDERECO_ALUNO} onChange={(e) => updateField('ENDERECO_ALUNO', e.target.value)} /></label>
        <label className="block text-sm">Nascimento<input className={inputClass} type="date" value={form.DATA_NASCIMENTO_ALUNO} onChange={(e) => updateField('DATA_NASCIMENTO_ALUNO', e.target.value)} /></label>
        <label className="block text-sm">Celular<input className={inputClass} type="tel" maxLength={30} value={form.CELULAR_ALUNO} onChange={(e) => updateField('CELULAR_ALUNO', e.target.value)} /></label>
        <label className="block text-sm">E-mail<input className={inputClass} type="email" maxLength={190} value={form.EMAIL_ALUNO} onChange={(e) => updateField('EMAIL_ALUNO', e.target.value)} /></label>
      </div><div className="mt-5 flex gap-2"><button disabled={saving} className="flex-1 rounded-lg bg-[#01AFF1] px-4 py-2.5 text-sm font-bold text-black disabled:opacity-60">{saving ? 'Salvando…' : editing ? 'Salvar alterações' : 'Cadastrar aluno'}</button>{editing && <button type="button" onClick={reset} className="rounded-lg border border-white/25 px-4 py-2.5 text-sm">Cancelar</button>}</div></form>
      <section className="min-w-0"><form onSubmit={(event) => void searchSubmit(event)} className="mb-4 flex gap-2"><input className={inputClass} placeholder="Pesquisar por nome" value={search} onChange={(e) => setSearch(e.target.value)} /><button className="shrink-0 rounded-lg bg-black px-4 font-bold">Buscar</button></form><StatusMessage loading={loading} error={error} success={success} empty={!loading && !error && students.length === 0 ? 'Nenhum aluno ativo encontrado.' : undefined} />
        {!loading && !error && students.length > 0 && <div className="overflow-x-auto rounded-2xl border border-white/20 bg-black shadow-lg"><table className="w-full min-w-[700px] text-left text-sm"><thead className="bg-white/10 text-xs uppercase text-white/70"><tr><th className="p-4">Aluno</th><th className="p-4">Faixa</th><th className="p-4">Contato</th><th className="p-4">Ações</th></tr></thead><tbody className="divide-y divide-white/10">{students.map((student) => <tr key={student.ID} className="hover:bg-white/5"><td className="p-4 font-semibold">{student.NOME_ALUNO}<div className="mt-1 text-xs font-normal text-white/50">{student.DATA_NASCIMENTO_ALUNO || 'Nascimento não informado'}</div></td><td className="p-4">{student.FAIXA_ETARIA_ALUNO}</td><td className="p-4">{student.CELULAR_ALUNO || '—'}<div className="mt-1 text-xs text-white/55">{student.EMAIL_ALUNO || ''}</div></td><td className="p-4"><div className="flex gap-2"><button onClick={() => edit(student)} className="rounded-md border border-white/25 px-3 py-1.5 hover:bg-white/10">Editar</button><button onClick={() => setDeleting(student)} className="rounded-md border border-red-400/50 px-3 py-1.5 text-red-200 hover:bg-red-950">Inativar</button></div></td></tr>)}</tbody></table></div>}
      </section>
    </div>
    {deleting && <ConfirmDialog title="Inativar aluno?" message={`O cadastro de ${deleting.NOME_ALUNO} será inativado. O histórico relacionado será preservado.`} onCancel={() => setDeleting(null)} onConfirm={inactivate} />}
  </>;
}
