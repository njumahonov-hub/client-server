const express = require("express")
const cors = require("cors")
const userrouter = require("./routes/users.routes")
const todorouter = require("./routes/todo.routes")
require("dotenv").config()


const app = express()
app.use(cors())
app.use(express.json())

app.use(userrouter)
app.use(todorouter)
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log("server is running :", PORT);
    
})