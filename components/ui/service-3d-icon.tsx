import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

export interface Service3DIconProps {
  icon: LucideIcon
  className?: string
}

// A small badge that gently rocks back and forth in 3D space (rotateY/rotateX)
// to give each service its own subtle, continuous 3D animation.
export function Service3DIcon({ icon: Icon, className }: Service3DIconProps) {
  return (
    <div
      className={cn(
        "flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary [perspective:600px]",
        className
      )}
    >
      <Icon className="badge-3d h-5 w-5" />
    </div>
  )
}
