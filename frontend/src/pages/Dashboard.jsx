import Navbar from "../components/Navbar";
import StatCard from "../components/StatCard";
import { useNavigate,useLocation } from "react-router-dom";
import { useState,useEffect } from "react"; 

export default function Dashboard() {
   const navigate = useNavigate();
   const location = useLocation();

   const [interviewType, setInterviewType] = useState("DSA");
   const [difficulty, setDifficulty] = useState("Easy");
  // Mock data (later from backend)
  const stats = {
    totalInterviews: 0, // change to >0 to test existing user
    averageScore: 7.6,
    strongestArea: "DSA",
  };

  const isNewUser = stats.totalInterviews === 0;

   // Function to handle starting interview
  const handleStartInterview = () => {
  navigate("/interview", {
  state: {
    interviewType,
    difficulty,
  },
});

};

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT SECTION */}
        <div className="lg:col-span-2 space-y-6">

          {/* Welcome Card */}
          <div className="bg-white rounded-xl shadow p-6">
            <h1 className="text-2xl font-bold">Welcome back 👋</h1>
            <p className="text-gray-600 mt-2">
              {isNewUser
                ? "Start your interview and begin your journey."
                : "You're making great progress. Keep going!"}
            </p>
          </div>

          {/* STATS SECTION */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {isNewUser ? (
              <>
                <StatCard title="Interviews Taken" value="0" />
                <StatCard title="Suggested Level" value="Easy" />
                <StatCard title="Prep Status" value="Getting Started 🚀" />
              </>
            ) : (
              <>
                <StatCard
                  title="Interviews Taken"
                  value={stats.totalInterviews}
                />
                <StatCard
                  title="Average Score"
                  value={`${stats.averageScore} / 10`}
                />
                <StatCard
                  title="Strongest Area"
                  value={stats.strongestArea}
                />
              </>
            )}
          </div>

          {/* RECENT INTERVIEWS (Only for existing users) */}
          {!isNewUser && (
            <div className="bg-white rounded-xl shadow p-6">
              <h2 className="text-lg font-semibold mb-4">
                Recent Interviews
              </h2>

              {[
                { type: "DSA", level: "Medium", score: 7.8 },
                { type: "Frontend", level: "Easy", score: 6.9 },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center py-3 border-b last:border-b-0"
                >
                  <div>
                    <p className="font-medium">
                      {item.type} • {item.level}
                    </p>
                    <p className="text-sm text-gray-500">
                      Score: {item.score}
                    </p>
                  </div>
                  <button className="text-indigo-600 font-medium">
                    View →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SECTION — START INTERVIEW */}
        <div className="bg-white rounded-xl shadow p-6 h-fit">
          <h2 className="font-semibold text-lg mb-4">
            🎤 Start Interview
          </h2>

          <div className="space-y-4">
            {/* CATEGORY */}
            <select
              value={interviewType}
             onChange={(e) => setInterviewType(e.target.value)}
             className="w-full border rounded-lg p-3">
              <option>DSA</option>
              <option>Frontend</option>
              <option>Backend</option>
            </select>

            {/* DIFFICULTY */}
            <select 
             value={difficulty}
             onChange={(e) => setDifficulty(e.target.value)}
            className="w-full border rounded-lg p-3">
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>

            <button 
             onClick={handleStartInterview}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700">
              🚀 Start Interview
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
