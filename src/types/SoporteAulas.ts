export type SoporteAula = {
  id: number
  name: string
  building: string
  floor: number | string
  status: string
  description: string
}
export type SoporteAulaPage = {
  items: SoporteAula[]
  page: number
  size: number
  totalItems: number
  totalPages: number
}
export type Ticket = {
  id: number
  description: string
  status?: string
}
