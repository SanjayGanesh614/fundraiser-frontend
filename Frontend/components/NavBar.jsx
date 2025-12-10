import Link from 'next/link'
import Image from 'next/image'
import { Menu } from 'lucide-react'
import { useState } from 'react'
export default function NavBar(){
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-cream/85 backdrop-blur sticky top-0 z-40 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.jpg" width={150} height={48} alt="logo" />
          <div className="leading-4 hidden sm:block">
            <div className="font-bold" style={{fontFamily:'Merriweather'}}>Sri Radha Krishna Temple and Cultural Centre</div>
            <div className="text-xs text-zinc-600">Mandir Nirmana Seva</div>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="hover:text-primary">Home</Link>
          <Link href="/become-fundraiser" className="hover:text-primary">Become a Fundraiser</Link>
          <Link href="/about" className="hover:text-primary">About</Link>
        </nav>
        <button onClick={()=>setOpen(!open)} className="md:hidden p-2 rounded-lg bg-white border"><Menu className="w-5 h-5"/></button>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-4">
          <div className="card p-4 space-y-3">
            <Link href="/" onClick={()=>setOpen(false)}>Home</Link>
            <Link href="/become-fundraiser" onClick={()=>setOpen(false)}>Become a Fundraiser</Link>
            <Link href="/about" onClick={()=>setOpen(false)}>About</Link>
          </div>
        </div>
      )}
    </header>
  )
}
