import React, { useState } from "react";

export default function App() {
  const [jobUrl, setJobUrl] = useState("");
  const [userDocs, setUserDocs] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [customResume, setCustomResume] = useState("");
  const [customCoverLetter, setCustomCoverLetter] = useState("");
  const [used, setUsed] = useState(false);

  const handleGenerate = () => {
    if (used) return;
    setIsLoading(true);
    setCustomResume("");
    setCustomCoverLetter("");

    setTimeout(() => {
      const keywords = "React, JavaScript, Tailwind, API, ATS, Resume";
      setCustomResume(
        `Customized Resume based on:\n\n${userDocs}\n\nKeywords added: ${keywords}`
      );
      setCustomCoverLetter(
        `Dear Hiring Manager,\n\nI am excited to apply for the job at ${jobUrl}.\nMy skills include: ${keywords}.\n\nSincerely,\n[Your Name]`
      );
      setIsLoading(false);
      setUsed(true);
    }, 2000);
  };

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem",
          fontFamily: "system-ui, sans-serif",
          color: "#1f2937",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "800",
            marginBottom: "3rem",
            background: "linear-gradient(90deg, #7c3aed, #ec4899, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            animation: "textGlow 3s ease-in-out infinite",
            textAlign: "center",
          }}
        >
          Job Application Customizer (MVP)
        </h1>

        <input
          type="url"
          placeholder="Job posting URL"
          value={jobUrl}
          onChange={(e) => setJobUrl(e.target.value)}
          disabled={isLoading || used}
          style={{
            width: "600px",
            maxWidth: "90vw",
            padding: "1rem",
            marginBottom: "1.5rem",
            borderRadius: "0.5rem",
            border: "2px solid #a78bfa",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            outline: "none",
            fontSize: "1rem",
            backgroundColor: "#fff",
            transition: "border-color 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#7c3aed")}
          onBlur={(e) => (e.target.style.borderColor = "#a78bfa")}
        />

        <textarea
          rows={8}
          placeholder="Paste your resume & cover letter here"
          value={userDocs}
          onChange={(e) => setUserDocs(e.target.value)}
          disabled={isLoading || used}
          style={{
            width: "600px",
            maxWidth: "90vw",
            padding: "1.25rem",
            marginBottom: "2rem",
            borderRadius: "0.5rem",
            border: "2px solid #f472b6",
            boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            fontSize: "1rem",
            fontFamily: "monospace",
            resize: "vertical",
            backgroundColor: "#fff0f6",
            outline: "none",
            transition: "border-color 0.3s ease",
          }}
          onFocus={(e) => (e.target.style.borderColor = "#db2777")}
          onBlur={(e) => (e.target.style.borderColor = "#f472b6")}
        />

        <button
          onClick={handleGenerate}
          disabled={isLoading || used}
          style={{
            width: "600px",
            maxWidth: "90vw",
            padding: "1rem",
            marginBottom: "3rem",
            borderRadius: "0.75rem",
            background:
              isLoading || used
                ? "#9ca3af"
                : "linear-gradient(90deg, #7c3aed, #ec4899, #fbbf24)",
            color: "#fff",
            fontWeight: "700",
            fontSize: "1.125rem",
            cursor: isLoading || used ? "not-allowed" : "pointer",
            boxShadow:
              "0 8px 15px rgba(124, 58, 237, 0.3), 0 0 12px rgba(251, 191, 36, 0.3)",
            transition: "all 0.3s ease",
            userSelect: "none",
          }}
          onMouseDown={(e) => {
            if (!(isLoading || used))
              e.currentTarget.style.transform = "scale(0.95)";
          }}
          onMouseUp={(e) => {
            e.currentTarget.style.transform = "scale(1)";
          }}
        >
          {isLoading
            ? "Generating..."
            : used
            ? "Free Use Limit Reached"
            : "Generate"}
        </button>

        <textarea
          readOnly
          rows={10}
          placeholder="Customized Resume"
          value={customResume}
          style={{
            width: "600px",
            maxWidth: "90vw",
            padding: "1.5rem",
            marginBottom: "2rem",
            borderRadius: "0.75rem",
            border: "4px solid #a78bfa",
            backgroundColor: "#ede9fe",
            fontFamily: "monospace",
            fontSize: "1rem",
            resize: "vertical",
            boxShadow: "inset 0 0 10px rgba(167,139,250,0.3)",
            animation: "blinkFrame 2.5s ease-in-out infinite",
            outline: "none",
          }}
        />

        <textarea
          readOnly
          rows={10}
          placeholder="Customized Cover Letter"
          value={customCoverLetter}
          style={{
            width: "600px",
            maxWidth: "90vw",
            padding: "1.5rem",
            borderRadius: "0.75rem",
            border: "4px solid #f472b6",
            backgroundColor: "#fff0f6",
            fontFamily: "monospace",
            fontSize: "1rem",
            resize: "vertical",
            boxShadow: "inset 0 0 10px rgba(244,114,182,0.3)",
            animation: "blinkFrame 2.5s ease-in-out infinite",
            outline: "none",
          }}
        />
      </div>

      <style>{`
        @keyframes textGlow {
          0%, 100% {
            text-shadow:
              0 0 10px #a78bfa,
              0 0 20px #c084fc,
              0 0 30px #f9a8d4;
          }
          50% {
            text-shadow:
              0 0 15px #7c3aed,
              0 0 30px #db2777,
              0 0 45px #f43f5e;
          }
        }
        @keyframes blinkFrame {
          0%, 100% { border-color: #a78bfa; }
          50% { border-color: #f472b6; }
        }
      `}</style>
    </>
  );
}
