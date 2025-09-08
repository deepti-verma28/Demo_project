"use client";
export default function Sidebar({ active, onChange }) {
  const tabs = ["Chatbot", "Profit", "Amazon", "Shopify"];
  return (
    <aside className="w-56 shrink-0 h-[calc(100vh-2rem)] sticky top-4 bg-white shadow rounded-2xl p-3">
      <h3 className="font-semibold px-2 py-1">Panels</h3>
      <ul className="mt-2 space-y-1">
        {tabs.map((t) => (
          <li key={t}>
            <button
              onClick={() => onChange(t)}
              className={`w-full text-left px-3 py-2 rounded-xl ${
                active === t ? "bg-blue-600 text-white" : "hover:bg-gray-100"
              }`}
            >
              {t}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
