export function Footer() {
  return (
    <footer className="max-w-5xl w-full mx-auto mt-20 text-center relative z-10 border-t-2 border-dashed border-(--ink-color) pt-8">
      <p className="text-lg font-bold opacity-80">
        Designed with messy hands and coffee © {new Date().getFullYear()} Ari.
      </p>
      <p className="text-sm opacity-60 mt-2 font-sans">
        (No straight lines were harmed in the making of this site)
      </p>
    </footer>
  )
}
