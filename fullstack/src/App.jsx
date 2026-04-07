import React, { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {

 const [user, setUser] = useState(null);
 const [showSignup, setShowSignup] = useState(false);

 // FIXED
 const loginUser = (userData) => {

  setUser(userData);

 };

 const logout = () => {

  setUser(null);

 };

 return (

 <div>

 {!user ? (

  showSignup ? (

   <Signup setShowSignup={setShowSignup} />

  ) : (

   <Login
    loginUser={loginUser}
    setShowSignup={setShowSignup}
   />

  )

 ) : (

  <Dashboard
   user={user}
   logout={logout}
  />

 )}

 </div>

 );

}

export default App;