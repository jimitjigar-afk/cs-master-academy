"use client";

import { useEffect, useState } from "react";
import { collection, getCountFromServer } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Users, BookOpen, Megaphone, IndianRupee } from "lucide-react";
import StatCard from "@/components/admin/StatCard";
import { useAuth } from "@/context/AuthContext";

export default function AdminDashboard() {
  const { profile } = useAuth();
  const [counts, setCounts] = useState({ students: 0, courses: 0, announcements: 0 });
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [students, courses, announcements] = await Promise.all([
          getCountFromServer(collection(db, "users")),
          getCountFromServer(collection(db, "courses")),
          getCountFromServer(collection(db, "announcements")),
        ]);
        setCounts({
          students: students.data().count,
          courses: courses.data().count,
          announcements: announcements.data().count,
        });
      } catch (e) {
        setErr("Couldn't load stats — check that Firestore collections exist and rules allow admin reads.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div>
      <h1 className="font-display text-2xl font-semibold text-navy-950">
        Welcome{profile?.name ? `, ${profile.name}` : ""}
      </h1>
      <p className="mt-1 text-sm text-navy-900/60">Here's what's happening across the academy.</p>

      {err && (
        <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">{err}</p>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Students" value={loading ? "…" : counts.students} icon={Users} />
        <StatCard label="Courses" value={loading ? "…" : counts.courses} icon={BookOpen} />
        <StatCard label="Announcements" value={loading ? "…" : counts.announcements} icon={Megaphone} />
        <StatCard label="Revenue (this month)" value="₹0" icon={IndianRupee} />
      </div>

      <div className="mt-8 rounded-2xl border border-navy-900/10 bg-white p-6">
        <h2 className="font-display text-base font-semibold text-navy-900">Next steps</h2>
        <ul className="mt-3 space-y-2 text-sm text-navy-900/70 list-disc pl-5">
          <li>Add your first courses under <strong>Courses</strong>.</li>
          <li>Revenue and payment history will populate once Razorpay is wired up (see README).</li>
          <li>Student self-signup on the public site is the next module to build.</li>
        </ul>
      </div>
    </div>
  );
}
