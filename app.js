import express from "express"
import dotenv from "dotenv"
// import bodyparser from "body-parser"
import dsaImport from "./routes/routes.js"
const app = express()
dotenv.config()
// app.use(bodyparser.json())
// app.use(bodyparser.urlencoded({ extended: true }))
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(dsaImport)
const port = process.env.port || 3000
app.listen(port, ()=>{
    console.log(`Server is listen ${port}`)
})
