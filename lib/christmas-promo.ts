const CHRISTMAS_PROMO_START = "2026-12-15"
const CHRISTMAS_PROMO_END = "2026-12-25"

const eligibleMassageServices = new Set([
  "nuru",
  "erotic-massage",
  "sensual-massage",
  "full-combination",
  "thai-massage",
  "deep-tissue",
  "swedish",
  "couples",
  "head-foot",
])

function getAccraDate() {
  const dateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Accra",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date())
  const parts = Object.fromEntries(dateParts.map(({ type, value }) => [type, value]))

  return `${parts.year}-${parts.month}-${parts.day}`
}

export function isChristmasPromoVisible() {
  const today = getAccraDate()
  return today >= CHRISTMAS_PROMO_START && today <= CHRISTMAS_PROMO_END
}

export function isChristmasPromoEligible(date: string, service: string) {
  return (
    date >= CHRISTMAS_PROMO_START &&
    date <= CHRISTMAS_PROMO_END &&
    eligibleMassageServices.has(service)
  )
}
