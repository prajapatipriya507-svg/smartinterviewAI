import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import API from '../api/axios'


const Signup = () => {
  
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

//save form data to state
  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value});
  }

  //submit form data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

     // basic validation
    if (!form.name || !form.email || !form.password) {
      alert("All fields are required");
      return;
    }

    try {
      await API.post("/auth/signup", form);
      navigate("/login");
    } catch (error) {
      const message =
    error.response?.data?.message || "Signup failed. Please try again.";

  alert(message);
  console.error("Signup error:", error.response?.data || error);
    }
  };




  return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Create your account
        </h2>

        <form
          onSubmit={handleSubmit}
         className="space-y-4"
         >
          <h1 className='font-normal'>Full Name</h1>
          <input
            name="name"
            type="text"
            value={form.name}
            placeholder="Full Name"
            onChange = {handleChange}
            className="w-full border px-4 py-2 rounded-lg"
          />
           
          <h1 className='font-normal'>Email</h1>
          <input
            name="email"
            type="email"
            value={form.email}
            placeholder="Email"
            onChange = {handleChange}
            className="w-full border px-4 py-2 rounded-lg"
          />
           
          <h1 className='font-normal'>Password</h1>
          <input
            name="password"
            type="password"
            value={form.password}
            placeholder="Password"
            onChange = {handleChange}
            className="w-full border px-4 py-2 rounded-lg"
          />

          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">
            Sign Up
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup