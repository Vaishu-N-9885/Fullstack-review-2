import React, { useState, useEffect } from "react";
import AddStudent from "./AddStudent";
import Report from "./Report";
import StudentDashboard from "./StudentDashboard";

function Dashboard({ user, logout }) {

 const [marksData, setMarksData] = useState([]);

 /* Load marks from localStorage */
 useEffect(() => {

  const savedMarks =
   JSON.parse(localStorage.getItem("marks")) || [];

  setMarksData(savedMarks);

 }, []);

 /* Add marks */
 const addMarks = (record) => {

  setMarksData(prev => {

   const updatedMarks = [...prev, record];

   localStorage.setItem(
    "marks",
    JSON.stringify(updatedMarks)
   );

   return updatedMarks;

  });

 };

 /* Edit marks */
 const updateMarks = (index, newMarks) => {

  setMarksData(prev => {

   const updated = [...prev];

   updated[index].marks = Number(newMarks);

   localStorage.setItem(
    "marks",
    JSON.stringify(updated)
   );

   return updated;

  });

 };

 /* Delete marks */
 const deleteMarks = (index) => {

  setMarksData(prev => {

   const updated =
    prev.filter((_, i) => i !== index);

   localStorage.setItem(
    "marks",
    JSON.stringify(updated)
   );

   return updated;

  });

 };

 return (

 <div className="container">

 <h2>
 Welcome {user.fullName}
 </h2>

 <button
 className="logout"
 onClick={logout}
 >
 Logout
 </button>

 <hr />

 {user.role === "teacher" ? (

 <>
 <AddStudent
  addMarks={addMarks}
  teacherName={user.fullName}
 />

 <Report
  data={marksData}
  updateMarks={updateMarks}
  deleteMarks={deleteMarks}
  isTeacher={true}
  currentUser={user}
 />

 </>

) : (

 <StudentDashboard
  data={marksData}
  currentUser={user}
 />

)}

 </div>

 );

}

export default Dashboard;