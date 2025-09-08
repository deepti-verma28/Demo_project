"use client";

import { useDataStore } from "@/stores/useDataStore";
import ProductCharts from "@/components/ProductCharts";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function ProductDetailPage() {
  const params = useParams(); // { id: '0' }
  const router = useRouter();
  const item = useDataStore((s) => s.getRow(Number(params.id)));

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => { if (!u) router.replace("/"); });
    return () => unsub();
  }, [router]);

  if (!item) {
    return (
      <main className="p-6">
        <p className="text-gray-600">No product found. Go back to dashboard.</p>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold">{item["Product Name"]}</h1>
        <div className="mt-3 grid sm:grid-cols-3 gap-3">
          <Stat label="Sales" value={item.Sales} />
          <Stat label="Profit" value={item.Profit} />
          <Stat label="Profit %" value={`${item["Profit Percentage"]}%`} />
          <Stat label="TE" value={item.TE} />
          <Stat label="Credit" value={item.Credit} />
          <Stat label="Amazon Fee" value={item["Amazon Fee"]} />
        </div>
      </div>

      <ProductCharts item={item} />
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}
