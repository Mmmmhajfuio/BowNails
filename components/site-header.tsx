"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const NAV_LINKS = [
  { href: "/", label: "Αρχική" },
  { href: "/services", label: "Υπηρεσίες" },
  { href: "/#gallery", label: "Gallery" },
  { href: "/#testimonials", label: "Κριτικές" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <Image
            src="/logo.jpg"
            alt="Bow Nails"
            width={36}
            height={36}
            className="h-9 w-9 rounded-full object-cover"
            priority
          />
          <span className="text-lg font-bold tracking-tight">Bow Nails</span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium sm:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/reservations"
          className={cn(buttonVariants({ variant: "default", size: "sm" }), "hidden sm:inline-flex")}
        >
          Κλείσε ραντεβού
        </Link>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="sm:hidden"
          aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t px-4 py-3 sm:hidden">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/reservations"
            onClick={() => setOpen(false)}
            className={cn(buttonVariants({ variant: "default", size: "sm" }), "mt-2 w-full")}
          >
            Κλείσε ραντεβού
          </Link>
        </nav>
      )}
    </header>
  )
}
