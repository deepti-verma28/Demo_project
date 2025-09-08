"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, googleLogin, logout } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) router.replace("/upload");
    });
    return () => unsub();
  }, [router]);

  return (
    <main className="grid place-items-center h-screen">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-8">
        <h1 className="text-2xl font-bold mb-2">Welcome</h1>
        <p className="text-sm text-gray-500 mb-6">
          Continue with Google to upload your sheet.
        </p>

        {!user ? (
          <button
            onClick={googleLogin}
            className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium py-3"
          >
            Continue with Google
          </button>
        ) : (
          <button
            onClick={() => { logout(); }}
            className="w-full rounded-xl border py-3"
          >
            Sign out
          </button>
        )}
      </div>
    </main>
  );
}
