import { createContext, useEffect, useState } from "react"
import axios from "../config/axiosConfig"

export const DataContext = createContext();

const UserContext = ({ children }) => {
    const [userData, setUserData] = useState(null);
    const getUserData = async () => {
        try {
            const response = await axios.get("/api/auth/me");
            setUserData(response.data.user);
        } catch (error) {
            console.error(error)
        }
    }
    useEffect(() => {
        !userData && getUserData();
    }, [userData]);

    const value = {
        userData,
        setUserData,
        getUserData
    };
    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    )
}

export default UserContext