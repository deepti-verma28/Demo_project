"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useDataStore } from "@/stores/useDataStore";
import Sidebar from "@/components/Sidebar";
import DashboardTable from "@/components/DashboardTable";
import ChatbotPanel from "@/components/ChatbotPanel";
import ProfitPanel from "@/components/ProfitPanel";
import AmazonPanel from "@/components/AmazonPanel";
import ShopifyPanel from "@/components/ShopifyPanel";
import "@/lib/chartSetup";
import { Pie } from "react-chartjs-2";

export default function DashboardPage() {
  const rows = useDataStore((s) => s.rows);
  const router = useRouter();
  const [tab, setTab] = useState("Chatbot");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => { if (!u) router.replace("/"); });
    return () => unsub();
  }, [router]);

  const totals = useMemo(() => {
    const sum = (k) => rows.reduce((a, r) => a + (r[k] || 0), 0);
    return {
      sales: sum("Sales"),
      profit: sum("Profit"),
      fee: sum("Amazon Fee"),
      expenses: sum("TE") + sum("Credit") + sum("Amazon Fee"),
    };
  }, [rows]);

  const pieData = {
    labels: ["Profit", "Expenses"],
    datasets: [{ data: [totals.profit, totals.expenses] }],
  };

  return (
    <main className="p-4 md:p-6">
      <div className="flex gap-4">
        <Sidebar active={tab} onChange={setTab} />

        <div className="flex-1 space-y-6">
          <section>
            <h2 className="text-xl font-bold mb-3">Dashboard</h2>
            <div className="grid lg:grid-cols-3 gap-4">
              <div className="rounded-2xl border bg-white p-4">
                <p className="text-sm text-gray-500">Total Sales</p>
                <p className="text-2xl font-semibold">{totals.sales}</p>
              </div>
              <div className="rounded-2xl border bg-white p-4">
                <p className="text-sm text-gray-500">Total Profit</p>
                <p className="text-2xl font-semibold">{totals.profit}</p>
              </div>
              <div className="rounded-2xl border bg-white p-4">
                <p className="text-sm text-gray-500">Total Expenses</p>
                <p className="text-2xl font-semibold">{totals.expenses}</p>
              </div>
            </div>
          </section>

          <section className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <DashboardTable rows={rows} />
            </div>
            <div className="bg-white rounded-2xl shadow p-4">
              <h4 className="font-semibold mb-2">Profit vs Expenses</h4>
              <Pie data={pieData} />
            </div>
          </section>

          <section>
            {tab === "Chatbot" && <ChatbotPanel />}
            {tab === "Profit" && <ProfitPanel />}
            {tab === "Amazon" && <AmazonPanel />}
            {tab === "Shopify" && <ShopifyPanel />}
          </section>
        </div>
      </div>
    </main>
  );
}
