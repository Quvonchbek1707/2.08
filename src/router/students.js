import { Router } from "express";
import { createStudent, getStudentsAll, getStudentByQuery, getStudentSingle, putStudent, deleteStudent } from "../controller/students.js";

const StudentRouter = Router()

StudentRouter.get("/students/all", getStudentsAll)
StudentRouter.get("/students/single/:id", getStudentSingle)
StudentRouter.get("/students", getStudentByQuery)
StudentRouter.post("/students", createStudent)
StudentRouter.put("/students/:id", putStudent)
StudentRouter.delete("/students/:id", deleteStudent)

export default StudentRouter