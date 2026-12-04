import { useContext } from "react"
import { DataContext } from "../context/UserContext"
import { Navigate } from "react-router-dom";

const AuthWrapper = ({ children }) => {
    const { userData } = useContext(DataContext);
    return (
        userData ? children : <Navigate to="/signin" replace />
    )
}

export default AuthWrapper