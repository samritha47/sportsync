import { Bell, Menu, Plus, Search, UserCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Navbar({ onMenuClick, onCreateClick, onLoginClick, search, setSearch }) {
  return (
    <nav className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-4 md:px-7">
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" aria-label="Open menu"><Menu size={20} /></button>
        <div className="relative hidden sm:block"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search sports and games" className="w-64 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-500" /></div>
      </div>
      <div className="flex items-center gap-2 sm:gap-4">
        <Button onClick={onCreateClick} size="sm" className="hidden sm:inline-flex"><Plus size={15} /> Create game</Button>
        <button className="rounded-xl p-2 text-slate-500 hover:bg-slate-100" aria-label="Notifications"><Bell size={19} /></button>
        <button onClick={onLoginClick} className="flex items-center gap-2 rounded-xl p-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-700"><UserCircle size={19} /></span><span className="hidden sm:inline">My profile</span></button>
      </div>
    </nav>
  )
}
