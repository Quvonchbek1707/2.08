import fileSystem from "../utility/fileSystem.js";


const createStudent = (req, res)=>{

    const body = req.body;
    const {fullName, age, email, phone, password, id} = body
    if(!fullName){
        return res.status(400).send("fullName bo'sh kelishi mumkin emas")
    }else if(age==undefined){
        return res.status(400).send("age bo'sh kelishi mumkin emas")
    }else if(email==undefined){
        return res.status(400).send("email bo'sh kelishi mumkin emas")
    }else if(phone==undefined){
        return res.status(400).send("phone bo'sh kelishi mumkin emas")
    }else if(password==undefined){
        return res.status(400).send("password bo'sh kelishi mumkin emas")
    }
    
    let b = Number(age)
    if(!b){
        return res.status(400).send("age must be a number")
    }
    let v = email.endsWith("@gmail.com")
    if(!v){
        return res.status(400).send("email must be @gmail.com type")
    }
    const hasCapital = /[A-Z]/.test(password);
    const hasNumber = /\d/.test(password);
    const character = /\W/.test(password);
    if (!hasCapital || !hasNumber || !character){
        return res.status(400).send("password must contain at least one number, capital letter, speacial character")
    }

    let Students = fileSystem.read("students")

    const exists = Students.find(u => u.email === email)
    if(exists){
        return res.status(409).send("bu email bilan user mavjud")
    }
    let idCount = Students.length!=0?Students[Students.length-1].id+1 : 1
    const newStudent = {
        id: idCount,
        fullName,
        age,
        email,
        phone,
        password
    }
    Students.push(newStudent)
    fileSystem.write("students", Students)
    return res.status(201).send(newStudent)
}

const getStudentsAll = (req, res)=>{
    let Students = fileSystem.read("students")
    return res.status(200).send(Students)
}

const getStudentSingle = (req, res)=>{
    let Students = fileSystem.read("students")
    const {id} = req.params
    const StudentId = Students.findIndex(u => u.id === Number(id))
    console.log(Students[StudentId])
    if (StudentId===-1){
        return res.status(404).send({message: "Student Not Found"})
    }else{
        return res.status(200).send(Students[StudentId])
    }
}

const getStudentByQuery = (req, res) => {
    let Students = fileSystem.read("students")
    const filters = ["fullName", "age", "email", "phone", "password", "id"]
    
    if (Object.keys(req.query).length === 0) {
        return res.status(400).send("No filters provided");
    }
    const result = Students.filter(obj =>
      filters.every(key =>
        req.query[key] === undefined || String(obj[key]) === String(req.query[key])
      )
    );

    if (result.length === 0) {
        return res.status(404).send({ message: "Not Found" });
    }

    return res.status(200).send(result);
};

const putStudent = (req, res)=>{
    let Students = fileSystem.read("students")
    const body = req.body
    const {id} = req.params
    let StudentId = Students.findIndex((element)=> element.id === +id)
    if (StudentId===-1){
        return res.status(404).send({message: "Student Not Found"})
    }else{
        Students[StudentId] = {...Students[StudentId], ...body}
        fileSystem.write("students", Students)
        return res.status(200).send(Students[StudentId])
    }
}


const deleteStudent = (req, res)=>{
    let Students = fileSystem.read("students")
    const {id} = req.params
    let StudentId = Students.findIndex((element)=> element.id === +id)
    if (StudentId===-1){
        return res.status(404).send({message: "Student Not Found"})
    }else{
        Students.splice(StudentId, 1)
        fileSystem.write("students", Students)
        return res.status(200).send({message: "Successfully deleted"})
    }
}

export {createStudent, getStudentsAll, getStudentSingle, getStudentByQuery, putStudent, deleteStudent}