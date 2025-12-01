import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import axios from 'axios';
import {useNavigate} from 'react-router-dom'
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate =useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }
    axios.post('http://localhost:3001/register',{name,email,password})
    .then(result=> {console.log(result)
     navigate('./login')
    })
    .catch(err=> console.log(err))

    localStorage.setItem(
      "user",
      JSON.stringify({ name, email, password })
    );

    alert("Signup successful!");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">

          <div className="card shadow p-4">
            <h3 className="text-center mb-4">Signup</h3>

            <form onSubmit={handleSubmit}>
              
              <div className="mb-3">
                <label className="form-label">Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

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

              <button type="submit" className="btn btn-primary w-100">
                Signup
              </button>
            </form>

            <p className="mt-3">Already have an account?</p>

            <Link to="/login" className="btn btn-light border w-100">
              Login
            </Link>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Signup;
