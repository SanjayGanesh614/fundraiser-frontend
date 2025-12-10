
export default function Footer(){
  return (
    <footer className="bg-white border-t mt-10">
      <div className="max-w-7xl mx-auto px-6 py-8 text-sm text-zinc-600 flex flex-col md:flex-row items-center justify-between gap-3">
        <div>© {new Date().getFullYear()} Sri Radha Krishna Temple and Cultural Centre</div>
        <div className="flex gap-4">
          <a href="/about">About</a><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Contact</a>
        </div>
      </div>
    </footer>
  )
}
