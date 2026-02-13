import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
 
  // Auth state and user info
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState({ name: "", avatar: "" });

  // Check localStorage for token and user info
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = JSON.parse(localStorage.getItem("user")); // Assuming { name: "Priya", avatar: "url" }
    if (token && userData) {
      setIsLoggedIn(true);
      setUser(userData);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-100">
      <div className="mx-auto px-10 py-6 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg"></div>
          <span className="text-3xl font-bold text-gray-900">
            InterviewAI
          </span>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center gap-6 text-xl">
          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                Login
              </Link>

              <Link
                to="/signup"
                className="bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:opacity-90 transition"
              >
                Sign up
              </Link>
            </>
          ) : (
            <>
              {/* Profile with name and avatar */}
              <Link
                to="/profile"
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
              >
                {/* User Avatar */}
                <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden">
                  {user.avatar ? (
                    <img src={user.avatar} alt="avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span className="flex items-center justify-center w-full h-full text-gray-500 font-bold">
                      {user.name ? user.name.charAt(0) : "U"}
                    </span>
                  )}
                </div>
                {/* User Name */}
                <span>{user.name}</span>
              </Link>

              <button
                onClick={handleLogout}
                className=" text-black px-4 py-2 rounded-lg font-medium hover:opacity-90 transition"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}


