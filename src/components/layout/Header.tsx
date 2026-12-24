import Link from 'next/link'
import { LayoutGrid } from 'lucide-react'

const navItems = [
  { href: '/', label: '홈' },
  { href: '#features', label: '기능' },
  { href: '#pricing', label: '가격' },
] as const

export default function Header() {
  return (
    <header className="border-border bg-background/95 supports-backdrop-filter:bg-background/75 sticky top-0 z-50 w-full border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4">
        <Link
          href="/"
          className="text-foreground flex shrink-0 items-center gap-2.5 transition-opacity hover:opacity-85"
        >
          <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-lg shadow-sm">
            <LayoutGrid
              className="size-[1.15rem]"
              strokeWidth={2}
              aria-hidden
            />
          </span>
          <span className="font-heading text-base font-semibold tracking-tight sm:text-lg">
            Next App
          </span>
        </Link>

        <nav
          className="hidden min-w-0 flex-1 items-center justify-center gap-0.5 md:flex"
          aria-label="주 메뉴"
        >
          {navItems.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-muted-foreground hover:text-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="#"
            className="text-muted-foreground hover:text-foreground hidden text-sm font-medium transition-colors sm:inline-block"
          >
            로그인
          </Link>
          <Link
            href="#"
            className="bg-primary text-primary-foreground inline-flex items-center justify-center rounded-lg px-3.5 py-2 text-sm font-medium shadow-sm transition-opacity hover:opacity-90 sm:px-4"
          >
            시작하기
          </Link>
        </div>
      </div>

      <nav
        className="border-border flex items-center justify-center gap-1 border-t px-4 py-2 md:hidden"
        aria-label="모바일 메뉴"
      >
        {navItems.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className="text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
