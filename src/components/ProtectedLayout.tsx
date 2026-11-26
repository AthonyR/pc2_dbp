import { Link,Navigate,Outlet,replace,useNavigate } from "react-router-dom";
import { TOKEN_KEY  } from "../api";

export default function ProtectedLayout(){
    const navigate=useNavigate()
    if(!localStorage.getItem(TOKEN_KEY)return<navigate="/login" replace />)
    function logout(){
        localStorage.removeItem(TOKEN_KEY)
        navigate('/login',{replace:true})
    }
    return(
        <div className="mx-auto max-w-4x1 space-y-6 p-4 sm:p-8">
            <Link className="font-bold text-slate900 no-underline"
            to="/AulaSoporte>pagina protegida o idk 
            </link>"
            <button className="button" onClick={logout}>cerrar sessopm</button>
        </div>
        </header>
        <main><Outlet/></main>
        </div>
    )
}