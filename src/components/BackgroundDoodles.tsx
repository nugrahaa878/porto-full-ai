export function BackgroundDoodles() {
  return (
    <>
      <div className="absolute top-20 right-10 opacity-60 transform rotate-15 pointer-events-none">
        <svg width="150" height="150" viewBox="0 0 100 100" className="arrow-sketch" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 20,80 Q 40,30 80,20 M 60,15 L 85,18 L 75,40" />
        </svg>
      </div>

      <div className="absolute bottom-1/4 left-5 opacity-60 transform -rotate-10 pointer-events-none hidden md:block">
        <svg width="100" height="100" viewBox="0 0 100 100" className="arrow-sketch" fill="none" stroke="var(--ink-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="50" cy="50" r="40" strokeDasharray="10 5" />
          <path d="M 30,50 Q 50,30 70,50 Q 50,70 30,50" />
        </svg>
      </div>
    </>
  )
}
