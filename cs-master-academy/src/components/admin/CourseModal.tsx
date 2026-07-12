"use client";

import { useEffect, useState, FormEvent } from "react";
import Modal from "@/components/ui/Modal";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { Course } from "@/app/admin/courses/page";

export default function CourseModal({
  open,
  onClose,
  onSave,
  initial,
}: {
  open: boolean;
  onClose: () => void;
  onSave: (data: Omit<Course, "id">) => Promise<void>;
  initial?: Course | null;
}) {
  const [title, setTitle] = useState("");
  const [group, setGroup] = useState("Group 1");
  const [price, setPrice] = useState("1000");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (open) {
      setTitle(initial?.title ?? "");
      setGroup(initial?.group ?? "Group 1");
      setPrice(String(initial?.price ?? 1000));
      setDescription(initial?.description ?? "");
    }
  }, [open, initial]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({ title, group, price: Number(price), description });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={initial ? "Edit Course" : "Add Course"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input label="Subject title" required value={title} onChange={(e) => setTitle(e.target.value)} />
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-navy-800">Group</span>
          <select
            value={group}
            onChange={(e) => setGroup(e.target.value)}
            className="w-full rounded-lg border border-navy-900/15 bg-white px-3.5 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          >
            <option>Group 1</option>
            <option>Group 2</option>
          </select>
        </label>
        <Input
          label="Price (₹)"
          type="number"
          min={0}
          required
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-navy-800">Description</span>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            className="w-full rounded-lg border border-navy-900/15 bg-white px-3.5 py-2.5 outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20"
          />
        </label>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={saving}>
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
