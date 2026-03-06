import { useState } from "react"

const Form = () => {
    const [form, setForm] = useState()
    const [to, setTo] = useState()

    const send = () => {

    }
    return (
        <>
            <section className="bg-blue-300">
                <div className="flex flex-col items-center">
                    <div >
                        <label>From :</label><br />
                        <input onChange={(e) => {
                            setForm(e.target.value)
                            console.log(form)
                        }} className="bg-white border rounded focus:outline-hidden px-1" type="text" />
                    </div>

                    <div>
                        <label>To :</label><br />
                        <input onChange={(e) => {
                            setTo(e.target.value)
                            console.log(to)
                        }} className="bg-white border rounded focus:outline-hidden px-1" type="text" />
                    </div>
                </div>
                <div className=" flex flex-col items-center  w-full">
                    <div className="w-full flex my-5">
                        <textarea className="bg-white w-[70%] md:w-1/2 h-32 mx-auto focus:outline-hidden border-2 rounded p-2" placeholder="Enter your mail" />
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