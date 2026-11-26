import type { InputHTMLAttributes } from "react";
type FieldProps= InputHTMLAttributes<HTMLInputElement>&{
    id:string
    label:string
    error?:string
}
export deafult function Field({id,label,error,...input}:FieldProps){
    return(
        <div className="spave-y-1">
            <label className="block font-meidum" htmlFor={id}>{label}</label>
            <input{...input} id={id} className="w-full rounded border border-slate-400 px-3 py-2 focus:outline-blue-600"aria-invalid=


    )



get locations?page
get locations/:id
get locations/id/tickets






}