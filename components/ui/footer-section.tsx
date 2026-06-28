"use client"

import type { SVGProps } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Send } from "lucide-react"
import { cn } from "@/lib/utils"

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" {...props}>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.91h-2.33V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  )
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Footerdemo() {
  return (
    <footer className="relative border-t bg-background text-foreground">
      <div className="mx-auto w-full max-w-5xl px-4 py-12">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2 className="mb-4 text-3xl font-bold tracking-tight">Bow Nails</h2>
            <p className="mb-6 text-muted-foreground">
              Εγγραφείτε στο newsletter μας για νέα σχέδια, προσφορές και ειδήσεις.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <Input
                type="email"
                placeholder="Το email σου"
                className="pr-12 backdrop-blur-sm"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-8 w-8 rounded-full bg-primary text-primary-foreground transition-transform hover:scale-105"
              >
                <Send className="h-4 w-4" />
                <span className="sr-only">Εγγραφή</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Σύνδεσμοι</h3>
            <nav className="space-y-2 text-sm">
              <a href="#hero" className="block transition-colors hover:text-primary">
                Αρχική
              </a>
              <a href="#gallery" className="block transition-colors hover:text-primary">
                Gallery
              </a>
              <a href="#reservations" className="block transition-colors hover:text-primary">
                Ραντεβού
              </a>
              <a href="#testimonials" className="block transition-colors hover:text-primary">
                Κριτικές
              </a>
            </nav>
          </div>
          <div>
            <h3 className="mb-4 text-lg font-semibold">Επικοινωνία</h3>
            <address className="space-y-2 text-sm not-italic">
              <p>Λεωφόρος Παραδείγματος 123</p>
              <p>Αθήνα, Ελλάδα</p>
              <p>Τηλ: 210 1234567</p>
              <p>Email: info@bownails.gr</p>
            </address>
          </div>
          <div className="relative">
            <h3 className="mb-4 text-lg font-semibold">Ακολουθήστε μας</h3>
            <div className="mb-6 flex space-x-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        href="https://www.facebook.com/BowNailsKaisariani?locale=el_GR"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(buttonVariants({ variant: "outline", size: "icon" }), "rounded-full")}
                      />
                    }
                  >
                    <FacebookIcon />
                    <span className="sr-only">Facebook</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Βρες μας στο Facebook</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <a
                        href="https://www.instagram.com/bow_nails_kais/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(buttonVariants({ variant: "outline", size: "icon" }), "rounded-full")}
                      />
                    }
                  >
                    <InstagramIcon />
                    <span className="sr-only">Instagram</span>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Βρες μας στο Instagram</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 text-center md:flex-row">
          <p className="text-sm text-muted-foreground">
            © 2026 Bow Nails. Με επιφύλαξη παντός δικαιώματος.
          </p>
        </div>
      </div>
    </footer>
  )
}
