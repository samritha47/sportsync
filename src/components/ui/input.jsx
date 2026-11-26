import { cn } from '@/lib/utils'
export function Input({ className, ...props }) { return <input className={cn('w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none placeholder:text-slate-400 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10', className)} {...props} /> }
