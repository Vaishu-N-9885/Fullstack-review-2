import React, { useState } from "react";

function Signup({ setShowSignup }) {

 const [username,setUsername]=useState("");
 const [password,setPassword]=useState("");
 const [role,setRole]=useState("student");
 const [fullName,setFullName]=useState("");

 const handleSignup=(e)=>{

  e.preventDefault();

  const users =
  JSON.parse(localStorage.getItem("users")) || [];

  users.push({

   username,
   password,
   role,
   fullName

  });

  localStorage.setItem(
   "users",
   JSON.stringify(users)
  );

  alert("Signup successful");

  setShowSignup(false);

 };

 return(

 <div className="container">

 <h2>Create Account</h2>

 <form onSubmit={handleSignup}>

 <input
 placeholder="Username"
 required
 onChange={(e)=>setUsername(e.target.value)}
 />

 <input
 type="password"
 placeholder="Password"
 required
 onChange={(e)=>setPassword(e.target.value)}
 />

 <input
 placeholder={
 role==="teacher"
 ? "Teacher Full Name"
 : "Student Full Name"
 }
 required
 onChange={(e)=>setFullName(e.target.value)}
 />

 <select
 onChange={(e)=>setRole(e.target.value)}
 >

 <option value="student">
 Student
 </option>

 <option value="teacher">
 Teacher
 </option>

 </select>

 <button>
 Sign Up
 </button>

 </form>

 </div>

 );

}

export default Signup;