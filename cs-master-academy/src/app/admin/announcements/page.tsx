"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/Button";
import AnnouncementModal from "@/components/admin/AnnouncementModal";

type Announcement = {
  id: string;
  title: string;
  message: string;
  createdAt?: Timestamp;
};

export default function AnnouncementsPage() {
  const [items, setItems] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setItems(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Announcement, "id">) })));
        setLoading(false);
      },
      () => {
        setErr("Couldn't load announcements — check Firestore rules.");
        setLoading(false);
      }
    );
    return () => unsub();
  }, []);

  const handleSave = async (data: { title: string; message: string }) => {
    await addDoc(collection(db, "announcements"), { ...data, createdAt: serverTimestamp() });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this announcement?")) return;
    await deleteDoc(doc(db, "announcements", id));
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl font-semibold text-navy-950">Announcements</h1>
          <p className="mt-1 text-sm text-navy-900/60">Posts shown to students on their dashboard.</p>
        </div>
        <Button onClick={() => setModalOpen(true)}>
          <Plus size={16} /> New Announcement
        </Button>
      </div>

      {err && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{err}</p>}

      {loading ? (
        <p className="mt-8 text-sm text-navy-900/50">Loading…</p>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-navy-900/20 bg-white p-10 text-center">
          <p className="text-navy-900/60">No announcements posted yet.</p>
        </div>
      ) : (
        <div className="mt-6 space-y-3">
          {items.map((a) => (
            <div
              key={a.id}
              className="flex items-start justify-between rounded-2xl border border-navy-900/10 bg-white p-5"
            >
              <div>
                <p className="font-medium text-navy-950">{a.title}</p>
                <p className="mt-1 text-sm text-navy-900/70">{a.message}</p>
                {a.createdAt && (
                  <p className="mt-2 text-xs text-navy-900/40">
                    {a.createdAt.toDate().toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                )}
              </div>
              <button
                onClick={() => handleDelete(a.id)}
                className="rounded-lg p-2 text-navy-900/40 hover:bg-red-50 hover:text-red-600"
                aria-label="Delete"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}

      <AnnouncementModal open={modalOpen} onClose={() => setModalOpen(false)} onSave={handleSave} />
    </div>
  );
}
