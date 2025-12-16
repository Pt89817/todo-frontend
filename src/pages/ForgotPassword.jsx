import React, { useState } from "react";
import API from "../../api";
import { Link } from "react-router-dom";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [newPass, setNewPass] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await API.post("/auth/forgot-password", {
      email,
      newPassword: newPass,
    });

    alert(res.data.msg);
  };

  return (
    <div className="container mt-5 card  mx-auto lg-w-50 xl-w-25   shadow-lg p-3">
      <h2>Reset Password</h2>
      <form onSubmit={handleSubmit}>
        <input className="form-control mb-2" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)} />

        <input className="form-control mb-2" placeholder="New Password"
          onChange={(e) => setNewPass(e.target.value)} />

        <div className="d-md-flex  gap-2">
          <button className="btn  btn-primary d-block w-100 col-md-w-50 ">Update Password</button>
          <button  className="btn  btn-outline-secondary d-block w-100 mt-2 mt-md-0"><Link to="/" className="text-decoration-none fw-bold text-black ">BACK TO LOGIN </Link></button>
        </div>
      </form>
    </div>
  );
}
