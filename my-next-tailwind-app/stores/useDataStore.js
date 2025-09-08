"use client";
import { create } from "zustand";

export const useDataStore = create((set, get) => ({
  rows: [],                // full sheet rows
  setRows: (rows) => set({ rows }),
  getRow: (i) => get().rows?.[i],
}));
