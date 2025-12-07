const {Router} = require("express")
const { registr, login, updateuser, deleteuser, alluser } = require("../controller/users.controller")

const userrouter = Router()

userrouter.post("/registr", registr)
userrouter.get("/alluser", alluser )
userrouter.post("/login", login)
userrouter.put("/updateuser/:id", updateuser)
userrouter.delete("/deleteuser/:id", deleteuser)

module.exports = userrouter