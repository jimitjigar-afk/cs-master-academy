"use client";

import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";

type Student = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
  purchasedCourses?: string[];
  createdAt?: any;
};

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "users"), where("role", "==", "student"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setStudents(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Student, "id">) })));
        setLoading(false);
      },
      () => {
        setErr("Couldn't load students — check Firestore rules.");
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-navy-950">Students</h1>
      <p className="mt-1 text-sm text-navy-900/60">Everyone registered on the student site.</p>

      {err && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}

      {loading ? (
        <p className="mt-8 text-sm text-navy-900/50">Loading students…</p>
      ) : students.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center">
          <p className="text-navy-900/60">
            No students yet. They'll appear here once the public site's signup is live.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-hidden rounded-2xl border border-navy-900/10 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-900/10 text-left text-navy-900/50">
                <th className="px-5 py-3 font-medium">Name</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Phone</th>
                <th className="px-5 py-3 font-medium">Courses Owned</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id} className="border-b border-navy-900/5 last:border-0">
                  <td className="px-5 py-3 text-navy-950">{s.name || "—"}</td>
                  <td className="px-5 py-3 text-navy-900/70">{s.email || "—"}</td>
                  <td className="px-5 py-3 text-navy-900/70">{s.phone || "—"}</td>
                  <td className="px-5 py-3 text-navy-900/70">{s.purchasedCourses?.length ?? 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
