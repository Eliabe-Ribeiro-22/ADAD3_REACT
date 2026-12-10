interface Props { error?: string; success?: string; loading?: boolean; empty?: string; }

export default function StatusMessage({ error, success, loading, empty }: Props) {
  if (loading) return <p className="rounded-xl border border-white/20 bg-black/15 px-4 py-5 text-center text-white/85">Carregando…</p>;
  if (error) return <p role="alert" className="rounded-xl border border-red-300/40 bg-red-950/60 px-4 py-3 text-sm text-white">{error}</p>;
  if (success) return <p role="status" className="rounded-xl border border-emerald-200/40 bg-emerald-950/50 px-4 py-3 text-sm text-white">{success}</p>;
  if (empty) return <p className="rounded-xl border border-white/20 bg-black/15 px-4 py-5 text-center text-white/75">{empty}</p>;
  return null;
}
