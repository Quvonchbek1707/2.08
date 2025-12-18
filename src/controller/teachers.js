import fileSystem from "../utility/fileSystem.js";


const createTeacher = (req, res)=>{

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

    let Teachers = fileSystem.read("teachers")

    const exists = Teachers.find(u => u.email === email)
    if(exists){
        return res.status(409).send("bu email bilan user mavjud")
    }
    let idCount = Teachers.length!=0?Teachers[Teachers.length-1].id+1 : 1
    const newTeacher = {
        id: idCount,
        fullName,
        age,
        email,
        phone,
        password
    }
    Teachers.push(newTeacher)
    fileSystem.write("teachers", Teachers)
    return res.status(201).send(newTeacher)
}

const getTeachersAll = (req, res)=>{
    let teachers = fileSystem.read("teachers")
    return res.status(200).send(teachers)
}

const getTeacherSingle = (req, res)=>{
    let teachers = fileSystem.read("teachers")
    const {id} = req.params
    const TeacherId = teachers.findIndex(u => u.id === Number(id))
    console.log(teachers[TeacherId])
    if (TeacherId===-1){
        return res.status(404).send({message: "Teacher Not Found"})
    }else{
        return res.status(200).send(teachers[TeacherId])
    }
}

const getTeacherByQuery = (req, res) => {
    let teachers = fileSystem.read("teachers")
    const filters = ["fullName", "age", "email", "phone", "password", "id"]
    
    if (Object.keys(req.query).length === 0) {
        return res.status(400).send("No filters provided");
    }
    const result = teachers.filter(obj =>
      filters.every(key =>
        req.query[key] === undefined || String(obj[key]) === String(req.query[key])
      )
    );

    if (result.length === 0) {
        return res.status(404).send({ message: "Not Found" });
    }

    return res.status(200).send(result);
};

const putTeacher = (req, res)=>{
    let teachers = fileSystem.read("teachers")
    const body = req.body
    const {id} = req.params
    let TeacherId = teachers.findIndex((element)=> element.id === +id)
    if (TeacherId===-1){
        return res.status(404).send({message: "Teacher Not Found"})
    }else{
        teachers[TeacherId] = {...teachers[TeacherId], ...body}
        fileSystem.write("teachers", teachers)
        return res.status(200).send(teachers[TeacherId])
    }
}


const deleteTeacher = (req, res)=>{
    let teachers = fileSystem.read("teachers")
    const {id} = req.params
    let TeacherId = teachers.findIndex((element)=> element.id === +id)
    if (TeacherId===-1){
        return res.status(404).send({message: "Teacher Not Found"})
    }else{
        teachers.splice(TeacherId, 1)
        fileSystem.write("teachers", teachers)
        return res.status(200).send({message: "Successfully deleted"})
    }
}

export {createTeacher, getTeachersAll, getTeacherSingle, getTeacherByQuery, putTeacher, deleteTeacher}