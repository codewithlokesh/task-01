import express from "express"
import dbConnect from "./db/index.js"
import userRouter from "./routes/user.routes.js"

const app = express()
const port = 3000
dbConnect().then(() => {
    app.listen(port, () => {
        console.log("server is running on port:", port)
    })
}).catch((err) => {
    console.log("MongoDB Connection Failled !!", err)
})
app.get("/user", (req, res) => {
    res.send("Creating user")
})


app.use(express.json())

//routes
app.use("/api/user", userRouter)