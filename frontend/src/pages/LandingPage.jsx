
import React from 'react'
import Navbar from '../components/Navbar.jsx'
import heroImage from '../assets/heroImage.jpg'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

const LandingPage = () => {
   const navigate = useNavigate();
    
  useEffect(() => {
    const token = localStorage.getItem("token"); // adjust key if different

    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);


  return (
    <>
    <Navbar/>
     <section className="max-w-auto mx-auto px-6 py-20 grid md:grid-cols-2 gap-10">
        <div>
          <h1 className="text-5xl font-bold text-gray-900 leading-tight">
            Ace your next <br />
            <span className="text-indigo-600">AI Interview</span>
          </h1>

          <p className="mt-6 text-gray-600 text-lg">
            Improve your interview skills with real-time AI feedback.
            Like ChatGPT, but built for interviews.
          </p>

          <div className="mt-8 flex gap-4">
            <Link 
            to="/login"
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg">
              Sign In Now
            </Link>
            <button className="border px-6 py-3 rounded-lg">
              See Sample Report
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="h-full w-full bg-indigo-100 overflow-hidden rounded-lg flex items-center justify-center">
           <img
            src= {heroImage}
             className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </section>
      </>
  )
}

export default LandingPage 