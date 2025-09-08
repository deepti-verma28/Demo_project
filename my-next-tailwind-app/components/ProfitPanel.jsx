"use client";
import "@/lib/chartSetup";
import { useMemo } from "react";
import { useDataStore } from "@/stores/useDataStore";
import { Bar } from "react-chartjs-2";

export default function ProfitPanel() {
  const rows = useDataStore((s) => s.rows);

  const data = useMemo(() => {
    const labels = rows.map(r => r["Product Name"]);
    const profits = rows.map(r => r.Profit);
    return {
      labels,
      datasets: [{ label: "Profit", data: profits }]
    };
  }, [rows]);

  if (!rows.length) return <div className="p-4 bg-white rounded-2xl shadow">Upload sheet to see profit chart.</div>;

  return (
    <div className="p-4 bg-white rounded-2xl shadow">
      <h3 className="font-semibold mb-2">Product-wise Profit</h3>
      <Bar data={data} />
    </div>
  );
}
