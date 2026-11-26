type paginationprops={
    page:number
    totalpages:number
    loading:boolean
    onchange:(page:number)=>void
}
export default function pagination ({page,totalpages,loading,onchange}:paginationprops){
    return(
        <nav aria-label="paginacion" className=""flex flex-wrap items-center justify-center
    )
}
