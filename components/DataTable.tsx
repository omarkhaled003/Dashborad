"use client";

import { useMemo, useState } from "react";
import type { UserRow } from "@/lib/features/dataSlice";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

type SortKey = keyof Pick<UserRow, "name" | "email" | "role" | "status" | "lastActive" | "usage">;

interface Props {
  rows: UserRow[];
  loading?: boolean;
}

const PAGE_SIZE = 8;

export default function DataTable({ rows, loading }: Props) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"" | UserRow["status"]>("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);

  const filteredAndSorted = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    let result = rows;

    if (normalizedSearch) {
      result = result.filter(row => {
        return (
          row.name.toLowerCase().includes(normalizedSearch) ||
          row.email.toLowerCase().includes(normalizedSearch) ||
          row.role.toLowerCase().includes(normalizedSearch)
        );
      });
    }

    if (statusFilter) {
      result = result.filter(row => row.status === statusFilter);
    }

    result = [...result].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }

      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();

      if (aStr < bStr) return sortDirection === "asc" ? -1 : 1;
      if (aStr > bStr) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [rows, search, statusFilter, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const pagedRows = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, currentPage]);

  const handleHeaderClick = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(prev => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const handleExportPdf = () => {
    const doc = new jsPDF();

    autoTable(doc, {
      head: [["Name", "Email", "Role", "Status", "Last active", "Usage %"]],
      body: filteredAndSorted.map(row => [
        row.name,
        row.email,
        row.role,
        row.status,
        row.lastActive,
        row.usage.toString()
      ]),
      styles: { fontSize: 8 }
    });

    doc.save("users.pdf");
  };

  const handleExportExcel = () => {
    const worksheetData = filteredAndSorted.map(row => ({
      Name: row.name,
      Email: row.email,
      Role: row.role,
      Status: row.status,
      "Last active": row.lastActive,
      "Usage %": row.usage
    }));

    const worksheet = XLSX.utils.json_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Users");
    XLSX.writeFile(workbook, "users.xlsx");
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <input
              type="search"
              value={search}
              onChange={e => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search by name, email, or role"
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 placeholder:text-slate-500 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40"
            />
          </div>
          <select
            value={statusFilter}
            onChange={e => {
              setStatusFilter(e.target.value as typeof statusFilter);
              setPage(1);
            }}
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/40 sm:w-40"
          >
            <option value="">All statuses</option>
            <option value="Active">Active</option>
            <option value="Invited">Invited</option>
            <option value="Suspended">Suspended</option>
          </select>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleExportPdf}
            className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-100 hover:bg-slate-800"
          >
            Export PDF
          </button>
          <button
            type="button"
            onClick={handleExportExcel}
            className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-100 hover:bg-slate-800"
          >
            Export Excel
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-slate-200">
          <thead className="border-b border-slate-800 bg-slate-900/60 text-xs uppercase tracking-wide text-slate-400">
            <tr>
              <HeaderCell
                label="Name"
                sortKey="name"
                activeKey={sortKey}
                direction={sortDirection}
                onClick={handleHeaderClick}
              />
              <HeaderCell
                label="Email"
                className="hidden lg:table-cell"
                sortKey="email"
                activeKey={sortKey}
                direction={sortDirection}
                onClick={handleHeaderClick}
              />
              <HeaderCell
                label="Role"
                sortKey="role"
                activeKey={sortKey}
                direction={sortDirection}
                onClick={handleHeaderClick}
              />
              <HeaderCell
                label="Status"
                sortKey="status"
                activeKey={sortKey}
                direction={sortDirection}
                onClick={handleHeaderClick}
              />
              <HeaderCell
                label="Last active"
                className="hidden sm:table-cell"
                sortKey="lastActive"
                activeKey={sortKey}
                direction={sortDirection}
                onClick={handleHeaderClick}
              />
              <HeaderCell
                label="Usage %"
                className="text-right"
                sortKey="usage"
                activeKey={sortKey}
                direction={sortDirection}
                onClick={handleHeaderClick}
              />
            </tr>
          </thead>
          <tbody>
            {loading && rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                  Loading users...
                </td>
              </tr>
            ) : pagedRows.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-slate-400">
                  No users match the current filters.
                </td>
              </tr>
            ) : (
              pagedRows.map(row => (
                <tr key={row.id} className="border-b border-slate-800/60 last:border-0">
                  <td className="whitespace-nowrap px-3 py-3 text-sm font-medium text-slate-100">
                    {row.name}
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-3 text-xs text-slate-400 lg:table-cell">
                    {row.email}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-xs text-slate-200">{row.role}</td>
                  <td className="whitespace-nowrap px-3 py-3 text-xs">
                    <StatusPill status={row.status} />
                  </td>
                  <td className="hidden whitespace-nowrap px-3 py-3 text-xs text-slate-400 sm:table-cell">
                    {row.lastActive}
                  </td>
                  <td className="whitespace-nowrap px-3 py-3 text-right text-xs text-slate-100">
                    {row.usage}%
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800 pt-3 text-xs text-slate-400 sm:flex-row">
        <p>
          Showing <span className="font-semibold">{pagedRows.length}</span> of{" "}
          <span className="font-semibold">{filteredAndSorted.length}</span> users
        </p>
        <div className="inline-flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="rounded-md border border-slate-700 px-2 py-1 text-xs hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev
          </button>
          <span className="px-2">
            Page <span className="font-semibold">{currentPage}</span> of{" "}
            <span className="font-semibold">{totalPages}</span>
          </span>
          <button
            type="button"
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="rounded-md border border-slate-700 px-2 py-1 text-xs hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

function HeaderCell({
  label,
  sortKey,
  activeKey,
  direction,
  onClick,
  className
}: {
  label: string;
  sortKey: SortKey;
  activeKey: SortKey;
  direction: "asc" | "desc";
  onClick: (key: SortKey) => void;
  className?: string;
}) {
  const isActive = activeKey === sortKey;
  return (
    <th
      scope="col"
      onClick={() => onClick(sortKey)}
      className={`cursor-pointer px-3 py-2 text-xs font-medium ${className ?? ""}`}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        <span className="text-[10px] text-slate-500">
          {isActive ? (direction === "asc" ? "▲" : "▼") : "△"}
        </span>
      </span>
    </th>
  );
}

function StatusPill({ status }: { status: UserRow["status"] }) {
  const colorClasses =
    status === "Active"
      ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/40"
      : status === "Invited"
      ? "bg-amber-500/10 text-amber-300 border-amber-500/40"
      : "bg-rose-500/10 text-rose-300 border-rose-500/40";

  return (
    <span
      className={`inline-flex rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${colorClasses}`}
    >
      {status}
    </span>
  );
}

