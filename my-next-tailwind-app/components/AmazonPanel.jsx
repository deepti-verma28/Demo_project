"use client";
import { useState } from "react";

export default function AmazonPanel() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow p-4">
      {!ok ? (
        <form
          onSubmit={(e) => { e.preventDefault(); setOk(true); }}
          className="flex gap-2"
        >
          <input value={email} onChange={(e)=>setEmail(e.target.value)} required
                 type="email" placeholder="Amazon account email"
                 className="border rounded-lg p-2 flex-1" />
          <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white">Connect</button>
        </form>
      ) : (
        <div>
          <h3 className="font-semibold">Amazon-like Dashboard</h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Card title="Orders" value="1,248" />
            <Card title="Revenue" value="$84,320" />
            <Card title="Fees" value="$4,210" />
            <Card title="Net Profit" value="$27,640" />
          </div>
        </div>
      )}
    </div>
  );
}

function Card({ title, value }) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-semibold">{value}</p>
    </div>
  );
}
