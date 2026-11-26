export type SoporteAula{
    id:number
    name:string
    building:string
    floor:string
    status:string
    description:string
}
export type SoporteAulaDetail= SoporteAula & {}

export type SoporteAulaPage{
    items:SoporteAula[]
    pages:number
    size:number
    totalItems:number
    totalPages:number
}
export type errordevuelve{
    code:string
    message:string
}