import { Smartphone, Globe, Server, Wand2 } from 'lucide-react'

export function SpecialtiesSection() {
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

  return (
    <section id="about" className="mb-24 md:mb-32 scroll-mt-24">
      <div className="flex items-center gap-4 mb-12">
        <h3 className="text-4xl font-bold">What I Do Best</h3>
        <div className="flex-1 border-b-2 border-dashed border-(--ink-color) rounded-full"></div>
        <Wand2 className="w-8 h-8" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {specialties.map((spec, i) => (
          <div key={i} className="hand-drawn-box flex flex-col items-start bg-opacity-40" style={{ backgroundColor: '#fff' }}>
            <div className={`p-3 border-2 border-(--ink-color) rounded-[255px_15px_225px_15px/15px_225px_15px_255px] ${spec.color} mb-6 transform -rotate-3`}>
              {spec.icon}
            </div>
            <h4 className="text-2xl font-bold mb-3">{spec.title}</h4>
            <p className="text-lg opacity-80 leading-relaxed">{spec.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
