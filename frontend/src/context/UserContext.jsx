import { createContext, useEffect, useState } from "react"
import axios from "../config/axiosConfig"

export const DataContext = createContext();

const UserContext = ({ children }) => {
    const [userData, setUserData] = useState(null);
    const getUserData = async () => {
        const response = await axios.get("/api/auth/me");
        console.log(response);
        setUserData('hi');
    }

    useEffect(() => {
        getUserData();
    }, [])


    const value = {};
    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    )
}

export default UserContext