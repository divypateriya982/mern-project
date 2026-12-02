import { createContext } from "react"

export const DataContext = createContext();

const UserContext = ({children}) => {
    
    const value = {};

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    )
}

export default UserContext