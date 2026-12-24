import Link from 'next/link'
import { ExternalLink, LayoutGrid } from 'lucide-react'

const sections = [
  {
    title: '제품',
    links: [
      { href: '#features', label: '기능' },
      { href: '#pricing', label: '가격' },
    ],
  },
  {
    title: '회사',
    links: [
      { href: '#', label: '소개' },
      { href: '#', label: '문의' },
    ],
  },
  {
    title: '법적 고지',
    links: [
      { href: '#', label: '이용약관' },
      { href: '#', label: '개인정보처리방침' },
    ],
  },
] as const

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-border bg-muted/40 mt-auto border-t">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="text-foreground inline-flex items-center gap-2.5 transition-opacity hover:opacity-85"
            >
              <span className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-lg shadow-sm">
                <LayoutGrid
                  className="size-[1.15rem]"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
              <span className="font-heading text-base font-semibold tracking-tight">
                Next App
              </span>
            </Link>
            <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-relaxed">
              Next.js 기반 앱을 위한 기본 레이아웃 템플릿입니다.
            </p>
          </div>

          {sections.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-foreground text-sm font-semibold">{title}</h2>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map(({ href, label }) => (
                  <li key={href + label}>
                    <Link
                      href={href}
                      className="text-muted-foreground hover:text-foreground text-sm transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-border mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row">
          <p className="text-muted-foreground text-sm">
            © {year} Next App. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
