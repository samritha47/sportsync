import { useMemo, useState } from 'react'
import { CalendarCheck, Plus, Search, Users } from 'lucide-react'
import TaskCard from '@/components/TaskCard'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function DashBoard({ games, joinedGames, onJoin, onCreate, activePage, search, setSearch }) {
  const [sportFilter, setSportFilter] = useState('All sports')
  const visibleGames = useMemo(() => games.filter(game => {
    const sportMatch = sportFilter === 'All sports' || game.sport === sportFilter
    const term = search.toLowerCase().trim()
    const searchMatch = !term || `${game.title} ${game.sport} ${game.venue} ${game.host}`.toLowerCase().includes(term)
    const pageMatch = activePage !== 'My Matches' || joinedGames.includes(game.id)
    return sportMatch && searchMatch && pageMatch
  }), [games, joinedGames, sportFilter, search, activePage])

  return <main className="min-w-0 flex-1 bg-slate-50 p-4 md:p-7">
    <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-xs font-bold uppercase tracking-widest text-emerald-600">SPORTSYNC COMMUNITY</p><h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">{activePage === 'Dashboard' ? 'Dashboard' : activePage}</h2><p className="mt-1 text-sm text-slate-500">Find players, join a game and get moving.</p></div><Button onClick={onCreate} className="sm:hidden"><Plus size={16} />Create game</Button></div>
    <div className="mb-7 grid gap-4 sm:grid-cols-3"><Card><CardContent className="flex items-center justify-between p-5"><div><p className="text-xs text-slate-500">Games listed</p><p className="mt-1 text-2xl font-extrabold">{games.length}</p></div><CalendarCheck className="text-emerald-600" /></CardContent></Card><Card><CardContent className="flex items-center justify-between p-5"><div><p className="text-xs text-slate-500">Games joined</p><p className="mt-1 text-2xl font-extrabold">{joinedGames.length}</p></div><Users className="text-violet-600" /></CardContent></Card><Card><CardContent className="flex items-center justify-between p-5"><div><p className="text-xs text-slate-500">Players needed</p><p className="mt-1 text-2xl font-extrabold">{games.reduce((n, g) => n + Math.max(0, g.maxPlayers - g.players), 0)}</p></div><Users className="text-orange-500" /></CardContent></Card></div>
    <section className="mb-7 rounded-2xl bg-slate-900 p-6 text-white md:p-8"><p className="text-xs font-bold uppercase tracking-widest text-emerald-300">Meet • Match • Play</p><h3 className="mt-3 max-w-xl text-2xl font-extrabold md:text-3xl">Your next teammate is closer than you think.</h3><p className="mt-2 max-w-lg text-sm leading-6 text-slate-300">Discover local games and connect with people who love the same sports as you.</p><Button onClick={onCreate} className="mt-5 bg-emerald-500 hover:bg-emerald-400"><Plus size={16} />Create a game</Button></section>
    <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h3 className="text-lg font-bold text-slate-900">{activePage === 'My Matches' ? 'Your joined games' : 'Available games'}</h3><p className="mt-1 text-xs text-slate-400">Choose a match and reserve your spot.</p></div><div className="flex gap-2"><div className="relative flex-1 sm:hidden"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search" className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm" /></div><select value={sportFilter} onChange={e => setSportFilter(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none"><option>All sports</option><option>Football</option><option>Badminton</option><option>Cricket</option><option>Basketball</option><option>Volleyball</option></select></div></div>
    {visibleGames.length ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visibleGames.map(game => <TaskCard key={game.id} game={game} joined={joinedGames.includes(game.id)} onJoin={onJoin} />)}</div> : <Card><CardContent className="py-12 text-center"><Search className="mx-auto mb-3 text-slate-300" size={28} /><p className="font-bold text-slate-700">No games found</p><p className="mt-1 text-sm text-slate-400">Try another filter or create a new game.</p></CardContent></Card>}
  </main>
}
