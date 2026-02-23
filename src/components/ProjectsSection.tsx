import { MonitorSmartphone } from 'lucide-react'

export function ProjectsSection() {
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
    <section id="work" className="mb-24 md:mb-32 scroll-mt-24">
      <div className="flex items-center gap-4 mb-12">
        <MonitorSmartphone className="w-8 h-8 transform rotate-6" />
        <h3 className="text-4xl font-bold">Selected Works</h3>
        <div className="flex-1 border-b-2 border-dashed border-(--ink-color) rounded-full hidden md:block"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <div key={i} className="hand-drawn-box group relative pt-12 flex flex-col justify-between" style={{ backgroundColor: '#fff' }}>
            <div className="absolute top-0 right-4 transform -translate-y-1/2 rotate-3 transition-transform group-hover:rotate-6">
              <div className="w-10 h-10 rounded-full border-2 border-(--ink-color) flex items-center justify-center font-bold text-xl bg-white shadow-[2px_2px_0_var(--ink-color)]" style={{ backgroundColor: project.color }}>
                {i + 1}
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
  )
}
