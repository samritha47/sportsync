import { CalendarDays, Compass, LayoutDashboard, Settings, Trophy, Users, X } from 'lucide-react'

const items = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Find Players', icon: Users },
  { label: 'Explore Games', icon: Compass },
  { label: 'My Matches', icon: CalendarDays },
  { label: 'Leaderboard', icon: Trophy },
]

export default function Sidebar({ activePage, setActivePage, open, onClose }) {
  return <>
    {open && <button onClick={onClose} className="fixed inset-0 z-30 bg-black/30 lg:hidden" aria-label="Close sidebar overlay" />}
    <aside className={`${open ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white p-5 transition-transform lg:static lg:z-auto lg:translate-x-0`}>
      <div className="mb-9 flex items-center justify-between"><div><h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Sport<span className="text-emerald-600">Sync</span></h1><p className="mt-0.5 text-[10px] font-bold tracking-[.18em] text-slate-400">FIND YOUR TEAM</p></div><button onClick={onClose} className="lg:hidden" aria-label="Close menu"><X size={19} /></button></div>
      <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">Menu</p>
      <div className="space-y-1">{items.map(({ label, icon: Icon }) => <button key={label} onClick={() => { setActivePage(label); onClose() }} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold ${activePage === label ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}><Icon size={18} />{label}</button>)}</div>
      <button onClick={() => { setActivePage('Settings'); onClose() }} className="mt-auto flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50"><Settings size={18} />Settings</button>
    </aside>
  </>
}
