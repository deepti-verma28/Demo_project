"use client";
import { useRouter } from "next/navigation";

export default function DashboardTable({ rows }) {
  const router = useRouter();
  if (!rows?.length) return <div className="p-4 bg-white rounded-2xl shadow">No data. Upload a sheet first.</div>;

  return (
    <div className="overflow-auto bg-white rounded-2xl shadow">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            {["Product Name","Sales","Profit","TE","Credit","Amazon Fee","Profit Percentage"].map(h=>(
              <th key={h} className="px-3 py-2 text-left font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}
              className="border-t hover:bg-gray-50 cursor-pointer"
              onClick={() => router.push(`/product/${i}`)}
            >
              <td className="px-3 py-2">{r["Product Name"]}</td>
              <td className="px-3 py-2">{r.Sales}</td>
              <td className="px-3 py-2">{r.Profit}</td>
              <td className="px-3 py-2">{r.TE}</td>
              <td className="px-3 py-2">{r.Credit}</td>
              <td className="px-3 py-2">{r["Amazon Fee"]}</td>
              <td className="px-3 py-2">{r["Profit Percentage"]}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
