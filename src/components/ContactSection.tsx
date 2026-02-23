import { Code2, Database, Mail, Linkedin } from 'lucide-react'

export function ContactSection() {
  return (
    <section id="contact" className="hand-drawn-box text-center py-16 md:py-24 bg-[#fff1] relative overflow-hidden mt-8 max-w-4xl mx-auto">
      {/* Decorative doodle inside the box */}
      <div className="absolute top-4 left-4 opacity-50">
        <Code2 className="w-12 h-12 text-[#a3e6ff] transform rotate-[-15deg]" />
      </div>
      <div className="absolute bottom-4 right-4 opacity-50">
        <Database className="w-12 h-12 text-[#ffb8d1] transform rotate-15" />
      </div>

      <h3 className="text-5xl md:text-6xl font-bold mb-6">Let's build something <span className="scribble-underline green">rad</span>!</h3>
      <p className="text-2xl opacity-80 mb-10 max-w-xl mx-auto">
        I'm currently open to new opportunities, freelance gigs, or just fun conversations over virtual coffee.
      </p>
      <div className="flex flex-wrap justify-center gap-6">
        <a href="mailto:hello@example.com" className="hand-drawn-btn text-xl px-10 py-4 transform hover:scale-105 active:scale-95">
          <Mail className="w-6 h-6" /> Drop an Email
        </a>
        <a href="https://linkedin.com/in" target="_blank" rel="noopener noreferrer" className="hand-drawn-btn blue text-xl px-6 py-4 transform rotate-2 hover:-rotate-2">
          <Linkedin className="w-6 h-6" />
        </a>
      </div>
    </section>
  )
}
