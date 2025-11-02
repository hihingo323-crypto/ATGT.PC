"use client"

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-orange-500">
              <span className="text-lg font-bold text-white">🚗</span>
            </div>
            <h1 className="text-xl font-bold text-foreground">An Toàn Giao Thông</h1>
          </div>
          <nav className="hidden gap-8 md:flex">
            <a href="#safety" className="text-sm font-medium text-foreground hover:text-red-500 transition">
              An Toàn
            </a>
            <a href="#tips" className="text-sm font-medium text-foreground hover:text-red-500 transition">
              Mẹo Lái Xe
            </a>
            <a href="#laws" className="text-sm font-medium text-foreground hover:text-red-500 transition">
              Luật Giao Thông
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
