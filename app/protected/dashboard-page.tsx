"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { fetchUsers, selectUsers, selectUsersStatus } from "@/lib/features/dataSlice";
import { logout, selectCurrentUser } from "@/lib/features/authSlice";
import DataTable from "@/components/DataTable";
import UsageChart from "@/components/UsageChart";

export default function DashboardPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const users = useAppSelector(selectUsers);
  const status = useAppSelector(selectUsersStatus);

  useEffect(() => {
    if (status === "idle") {
      void dispatch(fetchUsers());
    }
  }, [dispatch, status]);

  const activeCount = users.filter(u => u.status === "Active").length;
  const invitedCount = users.filter(u => u.status === "Invited").length;
  const suspendedCount = users.filter(u => u.status === "Suspended").length;
  const avgUsage =
    users.length > 0 ? Math.round(users.reduce((sum, u) => sum + u.usage, 0) / users.length) : 0;

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-50">
      <header className="flex items-center justify-between border-b border-slate-800 bg-slate-900/80 px-4 py-3 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600 text-sm font-bold">
            AD
          </span>
          <div>
            <p className="text-sm font-semibold">Analytics Dashboard</p>
            <p className="text-xs text-slate-400">Mocked SaaS workspace overview</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {user && (
            <div className="hidden text-right text-xs sm:block">
              <p className="font-medium">{user.name}</p>
              <p className="text-slate-400">{user.email}</p>
            </div>
          )}
          <button
            onClick={() => dispatch(logout())}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-100 shadow-sm hover:border-slate-500 hover:bg-slate-800"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="flex-1 space-y-6 px-4 py-4 sm:px-6 lg:px-8">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Active users" value={activeCount} />
          <StatCard label="Invited" value={invitedCount} />
          <StatCard label="Suspended" value={suspendedCount} />
          <StatCard label="Avg. usage (%)" value={avgUsage} />
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              User activity
            </h2>
            <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <UsageChart users={users} />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Snapshot
            </h2>
            <div className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-sm text-slate-300">
              <p>
                This dashboard is powered by{" "}
                <span className="font-semibold text-primary-300">Next.js</span>,{" "}
                <span className="font-semibold text-primary-300">Redux Toolkit</span>, and{" "}
                <span className="font-semibold text-primary-300">Recharts</span>.
              </p>
              <p>
                Use the table below to explore mocked workspace users with{" "}
                <span className="font-semibold">search</span>,{" "}
                <span className="font-semibold">sorting</span>,{" "}
                <span className="font-semibold">filters</span>, and{" "}
                <span className="font-semibold">pagination</span>.
              </p>
              <p>
                You can also export the current view to{" "}
                <span className="font-semibold">PDF</span> or{" "}
                <span className="font-semibold">Excel</span> for reporting.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
              Workspace users
            </h2>
            <p className="text-xs text-slate-500">
              Showing a mocked dataset for demonstration purposes.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <DataTable rows={users} loading={status === "loading"} />
          </div>
        </section>
      </main>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-semibold text-slate-50">{value}</p>
    </div>
  );
}

