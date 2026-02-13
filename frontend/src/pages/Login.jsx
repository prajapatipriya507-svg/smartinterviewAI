import React from 'react'
import { Link } from "react-router-dom";
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'


const Login = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
    email: "",
    password: "",
    });

    const [loading, setLoading] = useState(false);
  
    // save form data to state
    const handleChange = (e) => {
      setForm({ ...form, [e.target.name]: e.target.value });
    };

      
    // submit login data
  const handleSubmit = async (e) => {
    e.preventDefault();

    // basic validation
    if (!form.email || !form.password) {
      alert("Email and password are required");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", form);

     if (res.data.token) {
  localStorage.setItem("token", res.data.token);
  // STORE USER DATA (VERY IMPORTANT)
  localStorage.setItem(
    "user",
    JSON.stringify(res.data.user)
     );
  }

      navigate("/dashboard"); // or /dashboard
    } catch (error) {
      alert(
        error.response?.data?.message || "Login failed. Please try again."
      );
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
     <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">
          Welcome back
        </h2>
         
        <form 
        onSubmit={handleSubmit}
        className="space-y-4"
        >
          <h1 className='font-normal'>Email</h1>
          <input
           name="email"
            type="email"
            value={form.email}
            placeholder="Email"
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg"
          />
           
          <h1 className='font-normal'>Password</h1>
          <input
            name="password"
            type="password"
            value={form.password}
            placeholder="Password"
            onChange={handleChange}
            className="w-full border px-4 py-2 rounded-lg"
          />

          <button 
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg">
             {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-indigo-600">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login