import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import API from "../api/axios";

export default function Interview() {
  const location = useLocation();
  const navigate = useNavigate();

  const { interviewType, difficulty } = location.state || {};
  const [messages, setMessages] = useState([]);
  const [interviewId, setInterviewId] = useState(null);
  const [currentQuestionId, setCurrentQuestionId] = useState(null);
  const [loading, setLoading] = useState(false);
  
 
  //start interview
  const startInterview = async () => {

    if (!interviewType || !difficulty) return;

  try {
    const res = await API.post("/interview/start", {
      interviewType,
      difficulty,
    });

    setInterviewId(res.data.interviewId);

    setMessages([
      { role: "assistant", content: "Welcome! Let's begin your interview." }
    ]);

    fetchNextQuestion(res.data.interviewId);
  } catch (error) {
    console.error(error);
  }
};


// Fetch next question
const fetchNextQuestion = async (id) => {
  try {
    const res = await API.get(`/interview/${id}/question`);

    if (res.data.feedback) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: res.data.feedback }
      ]);
    }

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: res.data.question }
    ]);

    setCurrentQuestionId(res.data.questionId);
  } catch (err) {
    console.error(err);
  }
};

// Automatically start interview on component mount
    useEffect(() => {
  startInterview();
}, []);


  const [input, setInput] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const recognitionRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setInput(transcript);
    };

    recognitionRef.current = recognition;
  }, []);

  const toggleRecording = () => {
    if (!recognitionRef.current) return;

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
    setIsRecording(!isRecording);
  };

// Send message (user answer)
  const sendMessage = async () => {
  if (!input.trim()) return;
  if (!interviewId || !currentQuestionId) return;
   
  console.log("ANSWER:", input);
  console.log("INTERVIEW ID:", interviewId);
  console.log("QUESTION ID:", currentQuestionId);

  const answer = input;

  // Show user message immediately
  setMessages((prev) => [
    ...prev,
    { role: "user", content: answer }
  ]);

  setInput("");
  setLoading(true);

  try {
    // Send answer to backend
   const res = await API.post(
  `/interview/${interviewId}/${currentQuestionId}/answer`,
  {
    userAnswer: answer,
    answerType: "text",
  }
);

    
const answerId = res.data.data._id;


    // Call evaluation API
const evalRes = await API.post(
  `/interview/${interviewId}/${answerId}/evaluate`
);

    // Show AI feedback
    setMessages((prev) => [
  ...prev,
  {
    role: "assistant",
    content: `
Score: ${evalRes.data.evaluation.score}/10 
Strengths: ${evalRes.data.evaluation.strengths.join("\n- ")}
Weaknesses: ${evalRes.data.evaluation.weaknesses.join("\n- ")}
Suggestions: ${evalRes.data.evaluation.suggestions}
`
  }
]);   

    // Fetch next question
    fetchNextQuestion(interviewId);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      {/* TOP BAR */}
      <div className="flex justify-between items-center px-6 py-4 bg-white shadow-sm">
         <p className="font-medium">
       {interviewType} Interview • {difficulty}
        </p>
        <p className="text-sm text-gray-500">⏱ In progess </p>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[70%] px-4 py-3 rounded-2xl text-sm shadow-sm ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-white rounded-bl-none"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      {/* INPUT AREA */}
      <div className="bg-white px-6 py-4 shadow-[0_-4px_12px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3">
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type or speak your answer..."
            className="flex-1 resize-none rounded-xl px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          {/* MIC BUTTON */}
          <button
            onClick={toggleRecording}
            className={`px-4 py-3 rounded-xl shadow-sm transition ${
              isRecording
                ? "bg-red-100 text-red-600"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {isRecording ? "🛑" : "🎙️"}
          </button>

          {/* SEND BUTTON */}
          <button
            onClick={sendMessage}
            className="bg-indigo-600 text-white px-5 py-3 rounded-xl shadow-md hover:bg-indigo-700"
          >
            Send
          </button>
        </div>

        <p className="text-xs text-gray-400 mt-2">
          🎙️ Click mic to speak • Edit text • Send when ready
        </p>
      </div>
    </div>
  );
}




