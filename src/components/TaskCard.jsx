import { CalendarDays, Clock3, MapPin, Users } from 'lucide-react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function TaskCard({ game, joined, onJoin }) {
  const date = new Date(`${game.date}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', weekday: 'short' })
  const full = game.players >= game.maxPlayers
  return <Card className="flex flex-col transition hover:-translate-y-1 hover:shadow-md">
    <CardHeader><div className="mb-3 flex items-center justify-between"><span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">{game.sport}</span><span className="text-xs text-slate-400">{game.level}</span></div><CardTitle className="text-lg">{game.title}</CardTitle></CardHeader>
    <CardContent className="flex-1 space-y-2 text-sm text-slate-500"><p className="flex items-center gap-2"><MapPin size={15} />{game.venue}</p><p className="flex items-center gap-2"><CalendarDays size={15} />{date}</p><p className="flex items-center gap-2"><Clock3 size={15} />{game.time}</p></CardContent>
    <CardFooter className="flex-col items-stretch gap-3"><div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs"><span className="text-slate-500">Hosted by <b className="text-slate-700">{game.host}</b></span><span className="flex items-center gap-1 font-bold text-slate-700"><Users size={14} />{game.players}/{game.maxPlayers}</span></div><Button onClick={() => onJoin(game.id)} disabled={full && !joined} variant={joined ? 'outline' : 'default'}>{joined ? 'Leave game' : full ? 'Game full' : 'Join game'}</Button></CardFooter>
  </Card>
}
