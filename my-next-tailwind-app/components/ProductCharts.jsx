"use client";
import "@/lib/chartSetup";
import { Pie, Bar } from "react-chartjs-2";

export default function ProductCharts({ item }) {
  const pieData = {
    labels: ["Profit", "Expenses (TE+Credit+Fee)"],
    datasets: [{
      data: [item.Profit, item.TE + item.Credit + item["Amazon Fee"]],
    }],
  };

  const barData = {
    labels: ["Sales", "Profit", "Amazon Fee", "TE", "Credit"],
    datasets: [{ label: item["Product Name"], data: [item.Sales, item.Profit, item["Amazon Fee"], item.TE, item.Credit] }],
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl shadow p-4">
        <h4 className="font-semibold mb-2">Profit vs Expenses</h4>
        <Pie data={pieData} />
      </div>
      <div className="bg-white rounded-2xl shadow p-4">
        <h4 className="font-semibold mb-2">Breakdown</h4>
        <Bar data={barData} />
      </div>
    </div>
  );
}
