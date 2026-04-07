import React,{useState,useEffect} from "react";
import { subjectFaculty } from "../data/subjects";

function AddStudent({ addMarks, teacherName }) {

 const [students,setStudents]=useState([]);
 const [selectedStudent,setSelectedStudent]=useState("");
 const [marks,setMarks]=useState("");

 // find subject assigned to teacher
 const teacherSubject =
  subjectFaculty.find(
   s => s.teacher === teacherName
  );

 // load students
 useEffect(()=>{

  const users =
   JSON.parse(localStorage.getItem("users")) || [];

  const studentList =
   users.filter(
    u => u.role === "student"
   );

  setStudents(studentList);

 },[]);

 if(!teacherSubject){

  return <p>No subject assigned</p>;

 }

 const submitData=(e)=>{

  e.preventDefault();

  if(!selectedStudent || !marks) return;

  addMarks({

   studentName:selectedStudent,
   subject:teacherSubject.subject,
   teacher:teacherName,
   marks:Number(marks)

  });

  setMarks("");
  setSelectedStudent("");

 };

 return(

 <div>

 <h3>
 Subject: {teacherSubject.subject}
 </h3>

 <form onSubmit={submitData}>

 <select
  required
  value={selectedStudent}
  onChange={(e)=>
   setSelectedStudent(e.target.value)
  }
 >

 <option value="">
 Select Student
 </option>

 {students.map((s,i)=>(

 <option
  key={i}
  value={s.fullName}
 >

 {s.fullName}

 </option>

 ))}

 </select>

 <input
  type="number"
  placeholder="Marks"
  value={marks}
  onChange={(e)=>setMarks(e.target.value)}
  required
 />

 <button type="submit">
 Add
 </button>

 </form>

 </div>

 );

}

export default AddStudent;