import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

export default function Login({ onBack }) {
  function handleSubmit(event) { event.preventDefault(); alert('Demo login submitted. Backend authentication can be connected later.') }
  return <div className="flex min-h-[65vh] flex-1 items-center justify-center bg-slate-50 p-5"><Card className="w-full max-w-md"><CardHeader><p className="text-xs font-bold uppercase tracking-widest text-emerald-600">Welcome to SportSync</p><CardTitle className="mt-2 text-2xl">Login to your account</CardTitle><p className="text-sm text-slate-500">Sign in to find your next teammate.</p></CardHeader><CardContent><form id="login-form" onSubmit={handleSubmit} className="space-y-4"><div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="you@example.com" required /></div><div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" placeholder="Enter password" required /></div></form></CardContent><CardFooter className="flex-col gap-3"><Button form="login-form" className="w-full">Login</Button><Button variant="outline" onClick={onBack} className="w-full">Back to dashboard</Button></CardFooter></Card></div>
}
