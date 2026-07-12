"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Plus, Pencil, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import CourseModal from "@/components/admin/CourseModal";

export type Course = {
  id: string;
  title: string;
  group: string;
  price: number;
  description: string;
};

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Course | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "courses"), orderBy("title"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setCourses(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Course, "id">) })));
        setLoading(false);
      },
      () => {
        setErr("Couldn't load courses — check Firestore rules.");
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  const handleSave = async (data: Omit<Course, "id">) => {
    if (editing) {
      await updateDoc(doc(db, "courses", editing.id), { ...data });
    } else {
      await addDoc(collection(db, "courses"), { ...data, createdAt: serverTimestamp() });
    }
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this course? This can't be undone.")) return;
    await deleteDoc(doc(db, "courses", id));
  };

  const groups = ["Group 1", "Group 2"];

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-950">Courses</h1>
          <p className="mt-1 text-sm text-navy-900/60">Manage CS Executive subjects and pricing.</p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setModalOpen(true);
          }}
        >
          <Plus size={16} /> Add Course
        </Button>
      </div>

      {err && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}

      {loading ? (
        <p className="mt-8 text-sm text-navy-900/50">Loading courses…</p>
      ) : courses.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center">
          <p className="text-navy-900/60">No courses yet. Add your first CS Executive subject.</p>
        </div>
      ) : (
        groups.map((g) => {
          const inGroup = courses.filter((c) => c.group === g);
          if (inGroup.length === 0) return null;
          return (
            <div key={g} className="mt-8">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wide text-gold-600">
                {g}
              </h2>
              <div className="mt-3 overflow-hidden rounded-2xl border border-navy-900/10 bg-white">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-navy-900/10 text-left text-navy-900/50">
                      <th className="px-5 py-3 font-medium">Subject</th>
                      <th className="px-5 py-3 font-medium">Price</th>
                      <th className="px-5 py-3 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inGroup.map((c) => (
                      <tr key={c.id} className="border-b border-navy-900/5 last:border-0">
                        <td className="px-5 py-3 text-navy-950">{c.title}</td>
                        <td className="px-5 py-3 text-navy-900/70">₹{c.price.toLocaleString("en-IN")}</td>
                        <td className="px-5 py-3">
                          <div className="flex justify-end gap-1">
                            <button
                              onClick={() => {
                                setEditing(c);
                                setModalOpen(true);
                              }}
                              className="rounded-lg p-2 text-navy-900/50 hover:bg-navy-900/5 hover:text-navy-900"
                              aria-label="Edit"
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              onClick={() => handleDelete(c.id)}
                              className="rounded-lg p-2 text-navy-900/50 hover:bg-red-50 hover:text-red-600"
                              aria-label="Delete"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })
      )}

      <CourseModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        initial={editing}
      />
    </div>
  );
}
