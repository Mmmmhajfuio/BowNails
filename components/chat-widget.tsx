"use client"

import { useEffect, useRef, useState } from "react"
import { MessageCircle, Send, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const CHAT_ENDPOINT =
  "https://auraweb1.app.n8n.cloud/webhook/6927dda1-4b1b-46d7-a8df-6f8e4bf93b0d/chat"

const WELCOME_MESSAGE =
  "Καλώς ήρθες στο Bow Nails! 💅 Πώς μπορούμε να σε βοηθήσουμε σήμερα;"

const ERROR_MESSAGE =
  "Συγχωρέστε μας, κάτι πήγε στραβά. Δοκιμάστε ξανά ή καλέστε μας στο τηλέφωνο."

type ChatMessage = {
  id: string
  role: "user" | "bot"
  text: string
}

function createId() {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

function extractReplyText(data: unknown): string {
  if (typeof data === "string") return data
  if (data && typeof data === "object") {
    const record = data as Record<string, unknown>
    const candidate = record.output ?? record.text ?? record.message ?? record.reply
    if (typeof candidate === "string") return candidate
    if (Array.isArray(data) && data.length > 0) {
      return extractReplyText(data[0])
    }
  }
  return ERROR_MESSAGE
}

export function ChatWidget() {
  const [open, setOpen] = useState(false)
  const [sessionId] = useState(createId)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: createId(), role: "bot", text: WELCOME_MESSAGE },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messages, isLoading])

  async function handleSend() {
    const text = input.trim()
    if (!text || isLoading) return

    setMessages((prev) => [...prev, { id: createId(), role: "user", text }])
    setInput("")
    setIsLoading(true)

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatInput: text, sessionId }),
      })

      if (!res.ok) throw new Error(`Request failed with status ${res.status}`)

      const data = await res.json()
      const replyText = extractReplyText(data)
      setMessages((prev) => [...prev, { id: createId(), role: "bot", text: replyText }])
    } catch {
      setMessages((prev) => [...prev, { id: createId(), role: "bot", text: ERROR_MESSAGE }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open && (
        <div className="flex h-[70vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-2xl sm:h-[32rem] sm:w-80">
          <div className="flex items-center justify-between border-b border-border bg-primary px-4 py-3 text-primary-foreground">
            <span className="font-semibold">Μίλησε μαζί μας 💅</span>
            <button
              type="button"
              aria-label="Κλείσιμο"
              onClick={() => setOpen(false)}
              className="rounded-full p-1 transition-colors hover:bg-primary-foreground/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-3 py-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "max-w-[80%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed",
                  message.role === "user"
                    ? "ml-auto bg-primary text-primary-foreground"
                    : "bg-muted text-foreground"
                )}
              >
                {message.text}
              </div>
            ))}
            {isLoading && (
              <div className="max-w-[80%] rounded-2xl bg-muted px-3.5 py-2 text-sm text-muted-foreground">
                Πληκτρολογεί...
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleSend()
            }}
            className="flex items-center gap-2 border-t border-border p-3"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Γράψε το μήνυμά σου..."
              disabled={isLoading}
              aria-label="Μήνυμα"
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || !input.trim()}
              aria-label="Αποστολή"
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      )}

      <Button
        type="button"
        size="icon-lg"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Κλείσιμο συνομιλίας" : "Άνοιγμα συνομιλίας"}
        className="h-14 w-14 rounded-full shadow-xl"
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
      </Button>
    </div>
  )
}
