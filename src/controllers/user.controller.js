import { User } from "../models/user.model.js";
export const createUser = async (req, res) => {
    try {
        const { username, text } = req.body;
        console.log(username)
        console.log(text)
        if (!username || !text) {
            return res.status(403).json({ message: "user & text required" })
        }
        const user = await User.findOne({ username })
        if (user) {
            return res.status(402).json({ message: "user already exists..." })
        }
        const createUser = await User.create({
            username,
            text
        })
        const userCreated = await createUser.save()
        return res.status(200).json({ userCreated, message: "user created successfully.." })
    } catch (error) {
        console.log("error while create user", error)
        res.status(500).json({ message: "Internal server error" })
    }
}
export const getUser = async (req, res) => {
    try {
        // const {user} = req.body;


        res.status(200).json({ user: "lokesh rahul", age: 25 })

    } catch (error) {
        console.log("error while gettting user data", error)
        res.status(500).json({ message: "Internal server error in getUser" })
    }
}

