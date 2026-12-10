interface Props { title: string; description?: string; action?: React.ReactNode; }

export default function PageHeader({ title, description, action }: Props) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div><p className="mb-1 text-xs font-bold uppercase tracking-[.2em] text-black/65">ADAD3 · Gestão</p><h1 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h1>{description && <p className="mt-2 max-w-2xl text-sm text-white/85">{description}</p>}</div>
      {action}
    </div>
  );
}
