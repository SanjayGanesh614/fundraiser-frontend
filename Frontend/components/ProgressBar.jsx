export default function ProgressBar({value}){
  const pct = Math.max(0, Math.min(100, Number(value)||0))
  return (
    <div className="w-full h-3 bg-zinc-200 rounded-full overflow-hidden">
      <div className="h-full rounded-full" style={{width: pct + '%', background:'linear-gradient(90deg, var(--primary), var(--accent))'}} />
    </div>
  )
}
