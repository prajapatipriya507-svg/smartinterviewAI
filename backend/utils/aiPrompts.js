
export const generatePrompt = ({
    interviewType,
    difficulty,
    previousQuestions,
    previousAnswers,
}) =>{
    let basePrompt = "";
 
    if(interviewType === "DSA"){
        basePrompt = `
        You are an export DSA interviewer.
        Ask one ${difficulty} level data structures and algorithms question.
        Ask conceptual questions such that user can answer the concepts.
        Avoid repeating previous questions.
        Return ONLY the question text.
Do NOT include examples, constraints, headings, or explanations.
        `;
    }
 
    if(interviewType === "Frontend"){
        basePrompt = `
        You are a senior frontend developer.
        Ask one ${difficulty} level question related to HTML, CSS, JavaScript, React.
        Ask conceptual questions such that user can answer the concepts.
        Focus on real-world scenarios.
        Return ONLY the question text.
Do NOT include examples, constraints, headings, or explanations.
`;
    }

      if (interviewType === "Backend") {
       basePrompt = `
       You are a backend interviewer.
       Ask one ${difficulty} level question on Node.js, Express, MongoDB, APIs, or system design.
       Ask conceptual questions such that user can answer the concepts.
       Return ONLY the question text.
Do NOT include examples, constraints, headings, or explanations.
`;
  }

  return `
  ${basePrompt}
    Previous Questions: ${previousQuestions.join("\n ")}
    Previous Answers: ${previousAnswers.join("\n")}

    Ask the next best follow-up interview question.
  `

}

export const generateEvaluationPrompt = ({
  interviewType,
  difficulty,
  question,
  answer
}) => {
  return `
You are a senior technical interviewer.

Interview Type: ${interviewType}
Difficulty: ${difficulty}

Question:
"${question}"

Candidate Answer:
"${answer}"

Evaluate the answer strictly like a real interviewer.
Do NOT include explanations, markdown, or extra text.

Return ONLY valid JSON:

{
  "score": number (0-10),
  "strengths": [string],
  "weaknesses": [string],
  "suggestions": [string],
  "summary": string
}

Evaluation Criteria:
- Conceptual correctness
- Communication clarity
- Completeness
- Problem solving

No extra text.
`;
};
