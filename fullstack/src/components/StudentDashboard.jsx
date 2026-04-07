import React from "react";

function StudentDashboard({ data, currentUser }) {

 const studentMarks =
  data.filter(
   item =>
   item.studentName === currentUser.fullName
  );

 /* latest mark per subject */
 const latestMarks = {};

 studentMarks.forEach(item => {
  latestMarks[item.subject] = item;
 });

 const subjects =
 Object.values(latestMarks);

 const percentage =
 subjects.length > 0
 ? (
   subjects.reduce(
    (sum,s)=> sum + Number(s.marks),
    0
   ) / subjects.length
  ).toFixed(2)
 : 0;

 let grade = "C";

 if(percentage >= 90) grade = "A+";
 else if(percentage >= 80) grade = "A";
 else if(percentage >= 70) grade = "B";

 return (

 <div>   {/* removed container */}

 <h3>My Academic Dashboard</h3>

 <div className="average">
 Overall Percentage: {percentage}%
 </div>

 <div className="average">
 Grade: {grade}
 </div>

 <div className="average">
 Total Subjects: {subjects.length}
 </div>

 <h3>Subject Wise Marks</h3>

 <table>

 <thead>
 <tr>
 <th>Subject</th>
 <th>Marks</th>
 <th>Teacher</th>
 </tr>
 </thead>

 <tbody>

 {subjects.map((s,i)=>(

 <tr key={i}>

 <td>{s.subject}</td>
 <td>{s.marks}</td>
 <td>{s.teacher}</td>

 </tr>

 ))}

 </tbody>

 </table>

 </div>

 );

}

export default StudentDashboard;