import { useState } from "react"
import { createContext } from "react"
export const Context = createContext()
const Contextprovider = ({ children }) => {

    const [Popbox, setPopbox] = useState(false)
    return (
        <Context.Provider value={{Popbox, setPopbox}}>
            {children}
        </Context.Provider>
    )
}
export default Contextprovider