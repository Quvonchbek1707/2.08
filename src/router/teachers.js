import { Router } from "express";
import { createTeacher, getTeacherByQuery, getTeacherSingle, getTeachersAll, putTeacher, deleteTeacher } from "../controller/teachers.js";

const TeachersRouter = Router()

TeachersRouter.get("/teachers/all", getTeachersAll)
TeachersRouter.get("/teachers/single/:id", getTeacherSingle)
TeachersRouter.get("/teachers", getTeacherByQuery)
TeachersRouter.post("/teachers", createTeacher)
TeachersRouter.put("/teachers/:id", putTeacher)
TeachersRouter.delete("/teachers/:id", deleteTeacher)

export default TeachersRouter