export const CLOSED_RESERVATION_DATES: readonly string[] = ["2026-12-24", "2026-12-25", "2026-12-26", "2027-01-01"]

export const FULLY_BOOKED_DATES: readonly string[] = ["2026-12-25", "2026-12-26"]

export const CLOSURE_MESSAGE =
  "Am 24.12.2026 bleibt unser Restaurant geschlossen. Am 25. und 26.12.2026 sind wir bereits vollständig ausgebucht. Für diese Tage sind keine Online-Reservierungen möglich."

export const FULLY_BOOKED_MESSAGE =
  "Am 25. und 26. Dezember sind bereits alle Plätze vergeben. Vielen Dank für Ihr großes Interesse! Bitte wählen Sie einen anderen Tag – wir freuen uns auf Ihren Besuch."

export const isClosedReservationDate = (date: string) =>
  CLOSED_RESERVATION_DATES.includes(date)

export const isFullyBookedDate = (date: string) => FULLY_BOOKED_DATES.includes(date)

export const getClosedDateMessage = (date: string) =>
  isFullyBookedDate(date)
    ? FULLY_BOOKED_MESSAGE
    : "An diesem Tag bleibt unser Restaurant geschlossen. Für diesen Tag sind keine Reservierungen möglich."
