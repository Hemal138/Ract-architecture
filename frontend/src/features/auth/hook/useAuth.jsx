import { useContext } from "react";
import Register from "../components/Register";
import { registerApi } from "../services/auth.api";
import { AuthContext } from "../store/Auth.context";

export const useAuth = () => {
    const { error, setError, user, setUser, loading, setLoading } = useContext(AuthContext)
    
    const register = async ({username, email, password}) => {
        setLoading(true)
        setError(null)
        try{
            const response = await registerApi(username, email, password)
            setUser(response)
        } catch(err){
            setError(err)
        }
    }
    return {register, error, loading, user}

}