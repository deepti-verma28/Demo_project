"use client";

import * as XLSX from "xlsx";
import Papa from "papaparse";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDataStore } from "@/stores/useDataStore";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";

const REQUIRED_COLS = [
  "Product Name", "Sales", "Profit", "TE", "Credit", "Amazon Fee", "Profit Percentage"
];

export default function UploadPage() {
  const setRows = useDataStore((s) => s.setRows);
  const router = useRouter();
  const [file, setFile] = useState(null);
  const [err, setErr] = useState("");

  // simple guard: if not authed, go back to login
  useState(() => {
    const unsub = onAuthStateChanged(auth, (u) => { if (!u) router.replace("/"); });
    return () => unsub();
  }, []);

  const parseNumber = (v) => {
    if (v === null || v === undefined || v === "") return 0;
    if (typeof v === "number") return v;
    return Number(String(v).replace(/[,\s₹$%]/g, "")) || 0;
  };

  const normalizeRow = (r) => ({
    "Product Name": r["Product Name"] ?? "",
    Sales: parseNumber(r["Sales"]),
    Profit: parseNumber(r["Profit"]),
    TE: parseNumber(r["TE"]),
    Credit: parseNumber(r["Credit"]),
    "Amazon Fee": parseNumber(r["Amazon Fee"]),
    "Profit Percentage": parseNumber(r["Profit Percentage"]),
  });

  const hasRequiredColumns = (obj) => REQUIRED_COLS.every((k) => k in obj);

  const handleUpload = async () => {
    if (!file) return setErr("Select a .xlsx or .csv file.");
    setErr("");

    const ext = file.name.toLowerCase().split(".").pop();

    if (ext === "csv") {
      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: (res) => {
          const rows = res.data.map(normalizeRow);
          if (!rows.length || !hasRequiredColumns(res.data[0])) {
            setErr("Missing required columns in CSV.");
            return;
          }
          setRows(rows);
          router.push("/dashboard");
        },
        error: (e) => setErr(e.message),
      });
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        const wb = XLSX.read(e.target.result, { type: "binary" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const data = XLSX.utils.sheet_to_json(ws);
        if (!data.length || !hasRequiredColumns(data[0])) {
          setErr("Missing required columns in sheet.");
          return;
        }
        setRows(data.map(normalizeRow));
        router.push("/dashboard");
      };
      reader.readAsBinaryString(file);
    }
  };

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Upload Sheet</h1>
      <p className="text-sm text-gray-500 mb-6">
        Expected columns: {REQUIRED_COLS.join(", ")}
      </p>
      <div className="grid gap-3 sm:flex sm:items-center">
        <input
          type="file"
          accept=".xlsx,.csv"
          onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          className="block w-full rounded-lg border p-2"
        />
        <button
          onClick={handleUpload}
          className="rounded-lg bg-green-600 hover:bg-green-700 text-white px-6 py-2"
        >
          Upload & Continue
        </button>
      </div>
      {err && <p className="text-red-600 mt-4">{err}</p>}
    </main>
  );
}
