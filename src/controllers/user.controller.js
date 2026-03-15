export const createUser = async (req, res)=>{
    try {
        const {user, text} = req.body;
        console.log(user)
        console.log(text)
    } catch (error) {
        console.log("error while create user", error)
        res.status(500).json({message: "Internal server error"})
    }
}
export const getUser = async (req, res)=>{
    try {
        // const {user} = req.body;
        

        res.status(200).json({user:"lokesh rahul", age: 25})
       
    } catch (error) {
        console.log("error while gettting user data", error)
        res.status(500).json({message: "Internal server error in getUser"})
    }
}

