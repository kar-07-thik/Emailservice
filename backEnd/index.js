const express = require("express")
const app = express()
const CORS = require("cors")
app.use(CORS())
app.use(express.json())
const nodemailer = require("nodemailer");

app.post("/Sentinfo", async (req, res) => {
    console.log(req.body)
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "karthi533110@gmail.com",
                pass: "ykpg vitu swwg fgqe",
            },
        });
        const info = await transporter.sendMail({
            from: req.body.Form,
            to: req.body.To,
            subject: req.body.Sub,
            text: req.body.Body
        })
        res.status(200).json({ message: "Email send successFully" }).send()
    }
    catch (err) {
        console.log(err)
        res.status(500).json({ message: "Internal server error" }).send()
    }
})

app.listen(3000, () => {
    console.log("server Running..")
})