"use client";
import { useState } from "react";

export default function ChatbotPanel() {
  const [msgs, setMsgs] = useState([{ role: "bot", text: "Hi! Ask me about your data." }]);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMsgs((m) => [...m, { role: "user", text: input }, { role: "bot", text: "This is a demo chatbot 🤖" }]);
    setInput("");
  };

  return (
    <div className="bg-white rounded-2xl shadow p-4 h-full flex flex-col">
      <div className="flex-1 overflow-auto space-y-2">
        {msgs.map((m, i) => (
          <div key={i} className={m.role === "bot" ? "text-blue-700" : "text-gray-800"}>
            <span className="font-medium">{m.role === "bot" ? "Bot: " : "You: "}</span>{m.text}
          </div>
        ))}
      </div>
      <div className="mt-3 flex gap-2">
        <input className="flex-1 border rounded-lg p-2" value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Type a message..." />
        <button onClick={send} className="px-4 py-2 rounded-lg bg-blue-600 text-white">Send</button>
      </div>
    </div>
  );
}
