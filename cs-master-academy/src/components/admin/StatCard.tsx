import { LucideIcon } from "lucide-react";

export default function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string | number;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="text-sm text-navy-900/60">{label}</p>
        <div className="rounded-full bg-navy-900/5 p-2 text-gold-600">
          <Icon size={16} />
        </div>
      </div>
      <p className="mt-3 font-display text-2xl font-semibold text-navy-950">{value}</p>
    </div>
  );
}
