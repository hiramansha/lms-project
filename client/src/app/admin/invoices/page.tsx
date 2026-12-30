"use client";

import Link from "next/link";

interface InvoiceRow {
  id: string;
  studentName: string;
  courseTitle?: string;
  amount?: number;
  status: "Paid" | "Pending";
  createdAt: string;
}

const INVOICES: InvoiceRow[] = [
  {
    id: "INV-1001",
    studentName: "Amina Khan",
    courseTitle: "Industrial MERN Stack LMS with Next.js & TypeScript",
    amount: 79,
    status: "Paid",
    createdAt: "2026-12-20",
  },
  {
    id: "INV-1002",
    studentName: "Bilal Ahmed",
    courseTitle: undefined,
    amount: undefined,
    status: "Pending",
    createdAt: "2026-12-28",
  },
];

export default function AdminInvoicesPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-white">
      <header className="border-b border-slate-800 bg-[#0d1422]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/admin" className="text-xl font-bold">
            Learn<span className="text-amber-400">Hub</span> Admin
          </Link>
          <div className="flex gap-3 text-xs">
            <Link href="/admin" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-amber-400">
              Admin Home
            </Link>
            <Link href="/" className="rounded-lg border border-slate-700 px-3 py-1.5 hover:border-amber-400">
              Catalog
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-5 py-10">
        <h1 className="text-2xl font-bold">Invoices &amp; Transactions</h1>

        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0d1422]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-xs text-slate-400">
              <tr>
                <th className="px-5 py-3">Invoice ID</th>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Course</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {INVOICES.map((row) => (
                <tr key={row.id} className="border-b border-slate-800/60 last:border-0">
                  <td className="px-5 py-3 font-medium text-amber-300">{row.id}</td>
                  <td className="px-5 py-3">{row.studentName}</td>
                  <td className="px-5 py-3 text-slate-300">
                    {row.courseTitle ?? "Deleted / Unavailable Course"}
                  </td>
                  <td className="px-5 py-3">
                    {typeof row.amount === "number" ? `$${row.amount}` : "—"}
                  </td>
                  <td className="px-5 py-3 text-amber-300">{row.status}</td>
                  <td className="px-5 py-3 text-slate-400">{row.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
