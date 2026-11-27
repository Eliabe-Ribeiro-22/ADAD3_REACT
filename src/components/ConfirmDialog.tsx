import { useState } from 'react';

interface Props { title: string; message: string; onConfirm: () => Promise<void> | void; onCancel: () => void; }

export default function ConfirmDialog({ title, message, onConfirm, onCancel }: Props) {
  const [busy, setBusy] = useState(false);
  async function confirm() { setBusy(true); try { await onConfirm(); } finally { setBusy(false); } }
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="confirm-title" className="w-full max-w-md rounded-2xl border border-white/15 bg-black p-6 shadow-2xl">
        <h2 id="confirm-title" className="text-xl font-bold">{title}</h2><p className="mt-3 text-sm text-white/75">{message}</p>
        <div className="mt-6 flex justify-end gap-3"><button className="rounded-lg border border-white/25 px-4 py-2 text-sm hover:bg-white/10" onClick={onCancel} disabled={busy}>Cancelar</button><button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-bold hover:bg-red-500" onClick={() => void confirm()} disabled={busy}>{busy ? 'Aguarde…' : 'Inativar'}</button></div>
      </section>
    </div>
  );
}
