import express from "express"
import userRouter from "./routes/user.routes.js"
const app = express()


app.use(express.json())

//routes
app.use("/api/user", userRouter)