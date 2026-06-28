import { Sparkles, Footprints, Gem, Eye, Flower2, Palette, type LucideIcon } from "lucide-react"

export interface Service {
  slug: string
  name: string
  shortDescription: string
  duration: string
  priceFrom: number
  priceTo: number
  priceNote?: string
  icon: LucideIcon
}

// Τιμές βασισμένες σε έρευνα αγοράς για beauty salons στην Αττική (2026).
// Ενδεικτικές τιμές — μπορούν να προσαρμοστούν στον τιμοκατάλογο του εκάστοτε studio.
export const SERVICES: Service[] = [
  {
    slug: "manikiour",
    name: "Μανικιούρ",
    shortDescription:
      "Classic, spa ή ημιμόνιμο μανικιούρ με άψογο, καθαρό φινίρισμα στα χέρια σου.",
    duration: "45 λεπτά",
    priceFrom: 12,
    priceTo: 25,
    priceNote: "Ανάλογα με τον τύπο: classic, spa ή ημιμόνιμο βερνίκι.",
    icon: Sparkles,
  },
  {
    slug: "pentikiour",
    name: "Πεντικιούρ",
    shortDescription:
      "Περιποίηση και ανανέωση για τα πόδια σου, από classic έως πλήρες spa πεντικιούρ.",
    duration: "50 λεπτά",
    priceFrom: 15,
    priceTo: 27,
    priceNote: "Spa πεντικιούρ με ημιμόνιμο βερνίκι έως 27€.",
    icon: Footprints,
  },
  {
    slug: "texnita-nyxia",
    name: "Τεχνητά Νύχια",
    shortDescription:
      "Επέκταση νυχιών με gel ή acrygel, στο μήκος, σχήμα και σχέδιο που θες.",
    duration: "90 λεπτά",
    priceFrom: 30,
    priceTo: 45,
    priceNote: "Refill / συντήρηση ξεκινά από 25€.",
    icon: Gem,
  },
  {
    slug: "vlefarides",
    name: "Βλεφαρίδες",
    shortDescription:
      "Επεκτάσεις βλεφαρίδων (classic έως volume) ή lash lift & tint για έντονο βλέμμα.",
    duration: "75 λεπτά",
    priceFrom: 35,
    priceTo: 65,
    priceNote: "Lash lift & tint ξεκινά από 30€.",
    icon: Eye,
  },
  {
    slug: "apotrixosi",
    name: "Αποτρίχωση",
    shortDescription:
      "Αποτρίχωση με κερί σε πρόσωπο και σώμα, για απαλή και λεία επιδερμίδα.",
    duration: "15–45 λεπτά",
    priceFrom: 6,
    priceTo: 25,
    priceNote: "Τιμή ανά περιοχή (πρόσωπο, μασχάλες, πόδια, bikini).",
    icon: Flower2,
  },
  {
    slug: "makigiaz",
    name: "Μακιγιάζ",
    shortDescription:
      "Επαγγελματικό μακιγιάζ ημέρας, βραδινό ή για ειδικές περιστάσεις.",
    duration: "45–60 λεπτά",
    priceFrom: 25,
    priceTo: 50,
    priceNote: "Νυφικό / special occasion μακιγιάζ ξεκινά από 80€.",
    icon: Palette,
  },
]

export function getServiceBySlug(slug?: string) {
  return SERVICES.find((s) => s.slug === slug)
}
