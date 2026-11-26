import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import DashBoard from '@/pages/DashBoard'
import Login from '@/pages/Login'
import { initialGames } from '@/data/games'

const STORAGE_KEY = 'sportsync-joined-games'

export default function App() {
  const [games, setGames] = useState(initialGames)
  const [joinedGames, setJoinedGames] = useState([])
  const [activePage, setActivePage] = useState('Dashboard')
  const [search, setSearch] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const [showCreate, setShowCreate] = useState(false)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
      if (Array.isArray(saved)) setJoinedGames(saved)
    } catch { setJoinedGames([]) }
  }, [])

  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(joinedGames)) }, [joinedGames])

  function toggleJoin(id) {
    const joining = !joinedGames.includes(id)
    setJoinedGames(current => joining ? [...current, id] : current.filter(item => item !== id))
    setGames(current => current.map(game => game.id === id ? { ...game, players: Math.max(0, game.players + (joining ? 1 : -1)) } : game))
  }

  function createGame(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const game = { id: Date.now(), title: form.get('title'), sport: form.get('sport'), venue: form.get('venue'), date: form.get('date'), time: form.get('time'), players: 1, maxPlayers: Number(form.get('maxPlayers')), level: form.get('level'), host: 'Samritha' }
    setGames(current => [game, ...current])
    setJoinedGames(current => [...current, game.id])
    setShowCreate(false)
    setActivePage('Dashboard')
  }

  return <div className="min-h-screen bg-slate-50">
    <Navbar onMenuClick={() => setSidebarOpen(true)} onCreateClick={() => setShowCreate(true)} onLoginClick={() => setShowLogin(true)} search={search} setSearch={setSearch} />
    <div className="flex min-h-[calc(100vh-72px)]">
      {!showLogin && <Sidebar activePage={activePage} setActivePage={setActivePage} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />}
      {showLogin ? <Login onBack={() => setShowLogin(false)} /> : <DashBoard games={games} joinedGames={joinedGames} onJoin={toggleJoin} onCreate={() => setShowCreate(true)} activePage={activePage} search={search} setSearch={setSearch} />}
    </div>
    <Footer />
    {showCreate && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4" onMouseDown={e => { if (e.target === e.currentTarget) setShowCreate(false) }}><div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"><div className="mb-5 flex items-center justify-between"><div><h2 className="text-xl font-extrabold">Create a game</h2><p className="mt-1 text-sm text-slate-500">Add your match details.</p></div><button onClick={() => setShowCreate(false)} className="text-xl text-slate-400" aria-label="Close">×</button></div><form onSubmit={createGame} className="grid gap-3 sm:grid-cols-2"><input name="title" required placeholder="Game title" className="rounded-xl border border-slate-200 p-3 text-sm sm:col-span-2" /><select name="sport" className="rounded-xl border border-slate-200 p-3 text-sm"><option>Football</option><option>Badminton</option><option>Cricket</option><option>Basketball</option><option>Volleyball</option></select><select name="level" className="rounded-xl border border-slate-200 p-3 text-sm"><option>All levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select><input name="venue" required placeholder="Venue" className="rounded-xl border border-slate-200 p-3 text-sm sm:col-span-2" /><input name="date" required type="date" min={new Date().toISOString().slice(0, 10)} className="rounded-xl border border-slate-200 p-3 text-sm" /><input name="time" required type="time" className="rounded-xl border border-slate-200 p-3 text-sm" /><input name="maxPlayers" required type="number" min="2" max="50" defaultValue="10" placeholder="Total players" className="rounded-xl border border-slate-200 p-3 text-sm sm:col-span-2" /><button className="rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700 sm:col-span-2">Publish game</button></form></div></div>}
  </div>
}
