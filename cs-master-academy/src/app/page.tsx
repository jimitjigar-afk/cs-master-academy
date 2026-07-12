import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 px-6 text-center">
      <div className="w-14 h-14 rounded-full seal-ring flex items-center justify-center bg-navy-900 text-gold-300 font-display text-xl">
        CS
      </div>
      <div>
        <h1 className="font-display text-2xl font-semibold text-navy-900">CS Master Academy</h1>
        <p className="mt-2 text-navy-700/70 max-w-sm">
          The student site isn&apos;t built yet — this build starts with the admin console.
        </p>
      </div>
      <Link
        href="/admin/login"
        className="rounded-full bg-navy-900 text-ivory-50 px-6 py-2.5 text-sm font-medium hover:bg-navy-800 transition-colors"
      >
        Go to Admin Login
      </Link>
    </main>
  );
}
