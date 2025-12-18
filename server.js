import  express from "express"
import {TeacherRouter, StudentRouter} from "./src/router/router.js"

const app = express()
app.use(express.json())
app.use(StudentRouter)
app.use(TeacherRouter)


const PORT = 3005

app.listen(PORT, ()=>{
    console.log(`Server running on server ${PORT}`)
});