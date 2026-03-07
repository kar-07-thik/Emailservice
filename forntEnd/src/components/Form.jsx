import { useState } from "react"
import { useContext } from "react"
import axios from "axios"
import { Context } from "../context/Contextprovider"
const Form = () => {
    const {setPopbox}=useContext(Context)
    const [form, setForm] = useState("")
    const [to, setTo] = useState("")
    const [sub, setSub] = useState("")
    const [body, setBody] = useState("")

    const send = async () => {
        const res = await axios.post("http://localhost:3000/Sentinfo", { Form: form, To: to, Sub: sub, Body: body})
        console.log(res)
        setPopbox(true)
    }
    return (
        <>
            <section className="bg-blue-300">
                <div className="flex flex-col items-center">
                    <div >
                        <label>From :</label><br />
                        <input value={form} onChange={(e) => {setForm(e.target.value)}} className="bg-white border rounded focus:outline-hidden px-1" type="text" />
                    </div>

                    <div>
                        <label>To :</label><br />
                        <input value={to} onChange={(e) => {setTo(e.target.value)}} className="bg-white border rounded focus:outline-hidden px-1" type="text" />
                    </div>
                </div>
                <div className=" flex flex-col items-center  w-full">
                    <div className="w-[50%] folex flex-col  my-5">
                        <label>Subject:</label>
                        <textarea value={sub} onChange={(e) => { setSub(e.target.value)}} className="bg-white w-full  h-10 mx-auto focus:outline-hidden border-2 rounded p-2" />
                    </div>


                    <div className="w-full flex my-5">
                        <textarea value={body} onChange={(e) => {setBody(e.target.value)}} className="bg-white w-[70%] md:w-1/2 h-32 mx-auto focus:outline-hidden border-2 rounded p-2" placeholder="Write your message here" />
                    </div>


                    <div>
                        <button onClick={send} className="bg-black text-white px-3 my-5 rounded-2xl">
                            send
                        </button>
                    </div>

                </div>
            </section>
        </>
    )
}
export default Form 