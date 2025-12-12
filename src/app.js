import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser" //CRUD on cookies allowing

const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true //allows the client to send cookies/auth with cross-origin requests
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))

app.use(cookieParser())

export {app}