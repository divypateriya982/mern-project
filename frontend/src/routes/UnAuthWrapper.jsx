import { useContext } from "react"
import { DataContext } from "../context/UserContext"
import { Navigate } from "react-router-dom";

const UnAuthwrapper = ({children}) => {
    const {userData} = useContext(DataContext);
    return (
        !userData ? children : <Navigate to="/" replace />
    )
}

export default UnAuthwrapper