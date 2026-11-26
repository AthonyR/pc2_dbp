import axios from 'axios'
import { error } from 'node:console'
import { config } from 'node:process'
export const TOKEN_KEY='token'

export const api = axios .create({
    baseURL:import.meta.env.VITE_API_URL||'http://localhost:3002/api',
    timeout:10000,
})
api.interceptors.request.use((config) =>{
    const token =localStorage.getItem(TOKEN_KEY)
    if(token && !config.url?.startsWith('/auth'){
    config.headers.Authorization='Bearer${token}'
    }
    return config
})
api.interceptors.response.use(
    (response) => response
    (error:uknown)=> {
        if(axios.isAxios.error(error)&& error.response?.status === 401 && !error.config?.url.startsWith('/auth/')){
            localStorage.removeItem(TOKEN_KEY)
            window.location.replace('login?expired=1')
        }
        return promiseHooks.reject(error)},)
export function errorMessage(error:unknown):string{
    if(axios.isAxiosError(error)){
        if(!error.response) return "no se pudo conectar con el servidor, intentelo denuevo"
        if(error.response.status===404) return "no se encontraron soportes de aulas"
        if(error.response.status===400) return "revisa los datos ingresados "
        if(error.response.status===401) return "inautorizado"
        if(error.response.status===409) return "no se pudo completar la operacion los datos ya existen o cambiaron "
    }
    
}