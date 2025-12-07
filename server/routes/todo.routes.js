const {Router} = require("express")
const { alltodolist, onetodolist, addtodolist, updatetodolist, deletetodolist } = require("../controller/todo.controller")


const todorouter = Router()

todorouter.get("/alltodolist", alltodolist)
todorouter.get("/onetodolist/:id", onetodolist)
todorouter.post("/addtodolist", addtodolist)
todorouter.put("/updatetodolist/:id", updatetodolist)
todorouter.delete("/deletetodolist/:id", deletetodolist)

module.exports = todorouter