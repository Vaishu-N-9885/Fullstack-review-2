import React, { useState } from "react";
import { subjectFaculty } from "../data/subjects";

function Report({
 data,
 updateMarks,
 deleteMarks,
 isTeacher,
 currentUser
}) {

 const [editIndex, setEditIndex] = useState(null);

 /* filter data */

 let filteredData;

if(isTeacher){

 filteredData =
  data.filter(
   item =>
   item.teacher === currentUser.fullName
  );

}else{

 const studentRecords =
  data.filter(
   item =>
   item.studentName === currentUser.fullName
  );

 const latestSubjectMarks = {};

 studentRecords.forEach(record => {

  latestSubjectMarks[record.subject] = record;

 });

 filteredData =
  Object.values(latestSubjectMarks);

}
 /* average */

 const average =
 filteredData.length > 0
 ? (
     filteredData.reduce(
      (sum,item)=>
      sum + Number(item.marks),
      0
     ) / filteredData.length
   ).toFixed(2)
 : 0;

 return (

 <div>

 <h3>Performance Report</h3>

 <table>

 <thead>

 <tr>

 <th>Student Name</th>
 <th>Teacher</th>
 <th>Subject</th>
 <th>Marks</th>

 {isTeacher && <th>Edit</th>}
 {isTeacher && <th>Delete</th>}

 </tr>

 </thead>

 <tbody>

 {filteredData.length === 0 ? (

 <tr>
 <td colSpan="6">No data available</td>
 </tr>

 ) : (

 filteredData.map((item) => {

 /* find index in original array */

 const originalIndex =
 data.findIndex(
  d =>
   d.studentName === item.studentName &&
   d.subject === item.subject &&
   Number(d.marks) === Number(item.marks)
 );

 /* find teacher name if missing */

 const teacherName =
  item.teacher ||
  subjectFaculty.find(
   s => s.subject === item.subject
  )?.teacher ||
  "N/A";

 return (

 <tr key={originalIndex}>

 <td>{item.studentName}</td>

 <td>{teacherName}</td>

 <td>{item.subject}</td>

 <td>

 {editIndex === originalIndex ? (

 <input
 type="number"
 value={item.marks}
 onChange={(e)=>
  updateMarks(
   originalIndex,
   e.target.value
  )
 }
 onBlur={()=>
  setEditIndex(null)
 }
 />

 ) : (

 item.marks

 )}

 </td>

 {isTeacher && (

 <td>

 <button
 className="editBtn"
 onClick={() =>
  setEditIndex(originalIndex)
 }
 >
 Edit
 </button>

 <button
 className="deleteBtn"
 onClick={() =>
  deleteMarks(originalIndex)
 }
 >
 Delete
 </button>

 </td>

 )}

 </tr>

 );

 })

 )}

 </tbody>

 </table>

 <h4 className="average">
 Average Marks: {average}
 </h4>

 </div>

 );

}

export default Report;