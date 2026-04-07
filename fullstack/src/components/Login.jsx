import React, { useState, useEffect } from "react";

function Login({ loginUser, setShowSignup }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");

  const [generatedCaptcha, setGeneratedCaptcha] = useState("");
  const [captcha, setCaptcha] = useState("");

  const [error, setError] = useState("");

  useEffect(() => {
    generateCaptcha();
  }, []);

  const generateCaptcha = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let captchaStr = "";

    for (let i = 0; i < 5; i++) {
      captchaStr += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    setGeneratedCaptcha(captchaStr);
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

   const validUser = users.find(
 (u) =>
  String(u.username).trim() === String(username).trim() &&
  String(u.password) === String(password) &&
  u.role === role
);

    if (!validUser) {
      setError("Invalid credentials");
      return;
    }

    // captcha validation (case-insensitive)
    if (captcha.toLowerCase() !== generatedCaptcha.toLowerCase()) {
      setError("Wrong captcha");
      generateCaptcha();
      return;
    }

    setError("");
    loginUser(validUser);
  };

  return (
    <div className="container">
      <h2>Student Performance System</h2>
      <h3>Login</h3>

      <form onSubmit={handleLogin}>
        <input
          placeholder="Username"
          required
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          required
          onChange={(e) => setPassword(e.target.value)}
        />

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
        </select>

        <div className="captchaBox">
          <p><b>Enter:</b> {generatedCaptcha}</p>

          <input
            placeholder="Enter captcha"
            value={captcha}
            onChange={(e) => setCaptcha(e.target.value)}
          />

          <button type="button" onClick={generateCaptcha}>
            Refresh
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <button>Login</button>
      </form>

      <p>
        New user?
        <span className="link" onClick={() => setShowSignup(true)}>
          Signup
        </span>
      </p>
    </div>
  );
}

export default Login;