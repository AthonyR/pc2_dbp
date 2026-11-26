export type SoporteAula{
    id:number
    name:string
    building:string
    floor:string
    status:string
    description:string
}
export type SoporteAulaDetail

export type SoporteAulaPage{
    items:SoporteAula[]
    pages:number
    size:number
    totalItems:number
    totalPages:number
}