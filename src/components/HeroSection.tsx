import { Github } from 'lucide-react'

export function HeroSection() {
  return (
    <div className="max-w-3xl mb-24 md:mb-32">
      <div className="inline-block transform -rotate-2 mb-6">
        <span className="bg-[#b2f2bb] border-2 border-(--ink-color) px-4 py-1 rounded-[255px_15px_225px_15px/15px_225px_15px_255px] text-lg font-bold shadow-[2px_2px_0_var(--ink-color)]">
          Hello, World! 👋
        </span>
      </div>

      <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-(--ink-color)">
        I'm <span className="scribble-underline">Ari</span>. I build <br />
        <span className="scribble-underline pink">mobile & web apps</span> <br />
        that don't look boring.
      </h2>

      <p className="text-2xl md:text-3xl max-w-2xl opacity-90 mt-8 leading-relaxed">
        Software Engineer specializing in frontends that feel <span className="italic font-bold">alive</span>, and backends that just work perfectly. Always carrying a digital sketchbook.
      </p>

      <div className="flex flex-wrap gap-6 mt-12 items-center">
        <a href="#work" className="hand-drawn-btn text-xl px-8 py-3">View My Work</a>
        <a href="https://github.com/arinugraha" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xl hover:text-blue-600 transition-colors font-bold px-4 hover:-translate-y-1 transform">
          <Github className="w-6 h-6" /> GitHub
        </a>
      </div>
    </div>
  )
}
