import { Pencil } from 'lucide-react'

export function Header() {
  return (
    <header className="max-w-5xl w-full mx-auto flex justify-between items-center mb-16 md:mb-24 z-10">
      <div className="flex items-center gap-2 transform -rotate-2 cursor-pointer hover:rotate-1 transition-transform">
        <Pencil className="w-8 h-8 fill-yellow-200" strokeWidth={1.5} />
        <h1 className="text-3xl font-bold tracking-tight">Ari.</h1>
      </div>
      <nav className="flex gap-4 md:gap-8 items-center text-xl">
        <a href="#work" className="hover:underline underline-offset-8 decoration-2 decoration-wavy transition-all">Work</a>
        <a href="#about" className="hover:underline underline-offset-8 decoration-2 decoration-wavy transition-all">About</a>
        <a href="#contact" className="hand-drawn-btn">Say Hi!</a>
      </nav>
    </header>
  )
}
