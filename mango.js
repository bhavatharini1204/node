const express=require("express");
const mongoose=require("mongoose");
const app=express();
app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log("DB Connection Error:",err));
const studentSchema=new mongoose.Schema({
    name:String,
    age:Number,
    department:String,
    roll_no:String
});
const Student=mongoose.model("Student",studentSchema);
app.post('/insert',async(requestAnimationFrame,res)=>{
    const{name,age,department,roll_no}=requestAnimationFrame.body;
    const newStudent=new Student({name,age,department,roll_no});
    try{
        await newStudent.save();
        res.status(201).send("Student inserted");
    }
    catch(error){
        res.status(400).send("Error inserting students")
    }
});
app.get('/getAllStudents',async(requestAnimationFrame,res)=>{
    try{
        const data=await Student.find();
        res.send(data);
    }
    catch(error){
        res.status(500).send("Error fetching students");
    }
})
app.get('/getStudentByParams/:RollNo',async(req,res)=>{
    try{
        const{roll_no}=req.params;
        const data=await Student.findOne({roll_no});
        if(data){
            res.send(data);
        }else{
            res.status(404).send("Student not found");
        }
    }
    catch(error){
        res.status(500).send("Error fetching students");
    }
})
app.delete('/deleteStudentByRollNo',async(req,res)=>{
    const{roll_no}=req.body;
    try{
        const deleteCount=await Student.findOneAndDelete({roll_no})
        console.log(deleteStudent,roll_no);
        if(deletedStudent){
            res.send("Students deleted");
        }else{
            res.status(404).send("Studenrs not found");
        }
    }
    catch(err){
        res.send("Error in deleting students");
    }
});
app.get('/getStudentByQuery',async(req,res)=>{
    try{
        const{roll_no}=req.params;
        const data=await Student.findOne({roll_no});
        if(data){
            res.send(data);
        }else{
            res.status(404).send("Student not found");
        }
    }
    catch(error){
        res.status(500).send("Error fetching students");
    }
});
app.put('/updateStudent',async(req,res)=>{
    const {roll_no,name,age,department}=req.body;
    try{
        const updatedStudent=await Student.findOneAndUpdate(
            {roll_no},
            {name,age,department},
            {new:true}
        );
        if(updatedStudent){
            res.send("Student Updated");
        }else{
            res.status(404).send("Student not found");
        }
    }catch(error){
        res.send("error updating student")
    }
})
app.listen(3000);