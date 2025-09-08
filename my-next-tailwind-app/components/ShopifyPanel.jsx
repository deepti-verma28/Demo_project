"use client";
import { useState } from "react";
export default function ShopifyPanel() {
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      {!ok ? (
        <form onSubmit={(e)=>{e.preventDefault(); setOk(true);}} className="flex gap-2">
          <input className="border rounded-lg p-2 flex-1" placeholder="Shopify admin email"
                 type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} />
          <button className="px-4 py-2 rounded-lg bg-emerald-600 text-white">Connect</button>
        </form>
      ) : (
        <div>
          <h3 className="font-semibold">Shopify-like Dashboard</h3>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <Card title="Sessions" value="5,412" />
            <Card title="Conversion" value="2.4%" />
            <Card title="Sales" value="$32,910" />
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
