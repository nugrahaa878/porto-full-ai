import { createFileRoute } from '@tanstack/react-router'
import {
  Smartphone,
  Globe,
  Code2,
  Database,
  Terminal,
  Pencil,
  Mail,
  Github,
  Linkedin,
  MonitorSmartphone,
  Server,
  Wand2
} from 'lucide-react'

export const Route = createFileRoute('/')({ component: Portfolio })

function Portfolio() {
  const specialties = [
    {
      icon: <Smartphone className="w-10 h-10" strokeWidth={1.5} />,
      title: 'Mobile App Dev',
      description: 'Building snappy, native-feeling apps for iOS and Android using React Native & Swift. Focused on animations and smooth UX.',
      color: 'bg-[#a3e6ff]',
    },
    {
      icon: <Globe className="w-10 h-10" strokeWidth={1.5} />,
      title: 'Web App Dev',
      description: 'Crafting responsive, perfectly scaled web experiences with React, Next.js, and modern CSS. Fast, accessible, and magical.',
      color: 'bg-[#fcf193]',
    },
    {
      icon: <Server className="w-10 h-10" strokeWidth={1.5} />,
      title: 'Backend Systems',
      description: 'Designing robust database architectures, RESTful APIs, and microservices in Node.js and Go. Solid foundations.',
      color: 'bg-[#b2f2bb]',
    },
  ]

  const projects = [
    {
      title: 'Doodle Planner',
      type: 'Mobile App • React Native',
      description: 'A beautifully chaotic task manager for creative minds that hate strict lists.',
      link: '#',
      color: 'var(--accent-pink)',
    },
    {
      title: 'ScribbleBase',
      type: 'Web Platform • Next.js',
      description: 'An open-source CMS built for artists to manage their portfolio spaces without knowing code.',
      link: '#',
      color: 'var(--accent-blue)',
    },
    {
      title: 'Ink UI',
      type: 'Component Library',
      description: 'A hand-drawn inspired accessible React UI library. It literally looks like pencil markings.',
      link: '#',
      color: 'var(--accent-yellow)',
    }
  ]

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col pt-12 pb-24 px-4 sm:px-6 md:px-12 lg:px-24">
      {/* Decorative background doodles */}
      <div className="absolute top-20 right-10 opacity-60 transform rotate-[15deg] pointer-events-none">
        <svg width="150" height="150" viewBox="0 0 100 100" className="arrow-sketch" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 20,80 Q 40,30 80,20 M 60,15 L 85,18 L 75,40" />
        </svg>
      </div>

      <div className="absolute bottom-1/4 left-5 opacity-60 transform -rotate-[10deg] pointer-events-none hidden md:block">
        <svg width="100" height="100" viewBox="0 0 100 100" className="arrow-sketch" fill="none" stroke="var(--ink-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="40" strokeDasharray="10 5" />
          <path d="M 30,50 Q 50,30 70,50 Q 50,70 30,50" />
        </svg>
      </div>

      {/* Navbar */}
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

      {/* Hero Section */}
      <main className="max-w-5xl w-full mx-auto relative z-10 flex-grow">
        <div className="max-w-3xl mb-24 md:mb-32">
          <div className="inline-block transform rotate-[-2deg] mb-6">
            <span className="bg-[#b2f2bb] border-2 border-[var(--ink-color)] px-4 py-1 rounded-[255px_15px_225px_15px/15px_225px_15px_255px] text-lg font-bold shadow-[2px_2px_0_var(--ink-color)]">
              Hello, World! 👋
            </span>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight text-[var(--ink-color)]">
            I'm <span className="scribble-underline">Ari</span>. I build <br/> 
            <span className="scribble-underline pink">mobile & web apps</span> <br/>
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

        {/* Specialties */}
        <section id="about" className="mb-24 md:mb-32 scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-4xl font-bold">What I Do Best</h3>
            <div className="flex-1 border-b-2 border-dashed border-[var(--ink-color)] rounded-full"></div>
            <Wand2 className="w-8 h-8" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {specialties.map((spec, i) => (
              <div key={i} className="hand-drawn-box flex flex-col items-start bg-opacity-40" style={{ backgroundColor: '#fff' }}>
                <div className={`p-3 border-2 border-[var(--ink-color)] rounded-[255px_15px_225px_15px/15px_225px_15px_255px] ${spec.color} mb-6 transform -rotate-3`}>
                  {spec.icon}
                </div>
                <h4 className="text-2xl font-bold mb-3">{spec.title}</h4>
                <p className="text-lg opacity-80 leading-relaxed">{spec.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section id="work" className="mb-24 md:mb-32 scroll-mt-24">
          <div className="flex items-center gap-4 mb-12">
            <MonitorSmartphone className="w-8 h-8 transform rotate-6" />
            <h3 className="text-4xl font-bold">Selected Works</h3>
            <div className="flex-1 border-b-2 border-dashed border-[var(--ink-color)] rounded-full hidden md:block"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <div key={i} className="hand-drawn-box group relative pt-12 flex flex-col justify-between" style={{ backgroundColor: '#fff' }}>
                <div className="absolute top-0 right-4 transform -translate-y-1/2 rotate-3 transition-transform group-hover:rotate-6">
                  <div className="w-10 h-10 rounded-full border-2 border-[var(--ink-color)] flex items-center justify-center font-bold text-xl bg-white shadow-[2px_2px_0_var(--ink-color)]" style={{ backgroundColor: project.color }}>
                    {i+1}
                  </div>
                </div>

                <div>
                  <span className="text-sm font-bold opacity-70 tracking-wider uppercase mb-2 block font-sans">{project.type}</span>
                  <h4 className="text-2xl font-bold mb-4 transform group-hover:-rotate-1 transition-transform">{project.title}</h4>
                  <p className="text-lg opacity-80 mb-6 group-hover:opacity-100 transition-opacity">{project.description}</p>
                </div>
                
                <a href={project.link} className="inline-flex items-center font-bold text-xl hover:underline decoration-wavy decoration-2 self-start transform transition-transform group-hover:translate-x-1">
                  Read Case Study &rarr;
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* Let's Talk */}
        <section id="contact" className="hand-drawn-box text-center py-16 md:py-24 bg-[#fff1] relative overflow-hidden mt-8 max-w-4xl mx-auto">
           {/* Decorative doodle inside the box */}
           <div className="absolute top-4 left-4 opacity-50">
             <Code2 className="w-12 h-12 text-[#a3e6ff] transform rotate-[-15deg]" />
           </div>
           <div className="absolute bottom-4 right-4 opacity-50">
             <Database className="w-12 h-12 text-[#ffb8d1] transform rotate-[15deg]" />
           </div>

          <h3 className="text-5xl md:text-6xl font-bold mb-6">Let's build something <span className="scribble-underline green">rad</span>!</h3>
          <p className="text-2xl opacity-80 mb-10 max-w-xl mx-auto">
            I'm currently open to new opportunities, freelance gigs, or just fun conversations over virtual coffee.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="mailto:hello@example.com" className="hand-drawn-btn text-xl px-10 py-4 transform hover:scale-105 active:scale-95">
              <Mail className="w-6 h-6" /> Drop an Email
            </a>
            <a href="https://linkedin.com/in" target="_blank" rel="noopener noreferrer" className="hand-drawn-btn blue text-xl px-6 py-4 transform rotate-2 hover:rotate-[-2deg]">
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-5xl w-full mx-auto mt-20 text-center relative z-10 border-t-2 border-dashed border-[var(--ink-color)] pt-8">
        <p className="text-lg font-bold opacity-80">
          Designed with messy hands and coffee © {new Date().getFullYear()} Ari.
        </p>
        <p className="text-sm opacity-60 mt-2 font-sans">
          (No straight lines were harmed in the making of this site)
        </p>
      </footer>
    </div>
  )
}
