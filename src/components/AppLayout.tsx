import { NavLink, Outlet } from 'react-router-dom';

const links = [
  { label: 'Visão geral', to: '/dashboard', icon: '⌂' },
  { label: 'Alunos', to: '/alunos', icon: '♙' },
  { label: 'Notas', to: '/notas', icon: '▤' },
  { label: 'Chamadas', to: '/chamadas', icon: '✓' },
];

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-[var(--color-primary)] text-white">
      <header className="sticky top-0 z-20 border-b border-white/15 bg-black shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <NavLink to="/dashboard" className="flex items-center gap-3" aria-label="ADAD3 início">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#01AFF1] font-black text-black">A</span>
            <span className="text-lg font-extrabold tracking-wide">ADAD3 <span className="font-normal text-white/60">| Gestão</span></span>
          </NavLink>
          <nav className="flex max-w-full gap-1 overflow-x-auto" aria-label="Navegação principal">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={({ isActive }) => `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold transition ${isActive ? 'bg-[#01AFF1] text-black' : 'text-white/75 hover:bg-white/10 hover:text-white'}`}>
                <span className="mr-2" aria-hidden="true">{link.icon}</span>{link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10"><Outlet /></main>
      <footer className="mx-auto max-w-7xl px-4 pb-6 text-center text-xs text-black/70">ADAD3 · Gestão de alunos, notas e chamadas</footer>
    </div>
  );
}
