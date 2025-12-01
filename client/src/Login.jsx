import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Hello from "./Hello";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    axios
      .post("http://localhost:3001/login", { name, email, password })
      .then((result) => {
        console.log(result);
        if (result.data === "Success") {
          navigate("/Hello");
        }
      });
    const storedUser = JSON.parse(localStorage.getItem("user"));

    // if (!storedUser) {
    //   alert("No account found. Please signup first!");
    //   return;
    // }

    if (email === storedUser.email && password === storedUser.password) {
      alert("Login successful!");
      navigate("/hello"); // redirect to hello world page
    } else {
      alert("Wrong email or password");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h3 className="text-center mb-4">Login</h3>

            <form onSubmit={handleLogin}>
              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button className="btn btn-primary w-100">Login</button>
            </form>

            <p className="mt-3">Don't have an account?</p>

            <Link to="/register" className="btn btn-light border w-100">
              Signup
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
