
import { useContext } from "react"
import { Context } from "../context/Contextprovider"
const Pop = () => {
    const {Popbox}=useContext(Context)

    return (
        <>
            <div style={{ display: Popbox ? "block" : "none" }} className="Popbox">
                <h1>
                    ✅ Email SuccesFully sent
                </h1>
            </div>
        </>
    )
}
export default Pop