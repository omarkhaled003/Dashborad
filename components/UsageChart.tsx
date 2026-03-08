"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { UserRow } from "@/lib/features/dataSlice";

interface Props {
  users: UserRow[];
}

export default function UsageChart({ users }: Props) {
  const buckets = ["0-20", "21-40", "41-60", "61-80", "81-100"] as const;

  const data = buckets.map(bucket => {
    const [from, to] = bucket.split("-").map(Number);
    const count = users.filter(u => u.usage >= from && u.usage <= to).length;
    return {
      bucket,
      users: count
    };
  });

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ left: -24, right: 8, top: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="bucket" tick={{ fontSize: 12, fill: "#9ca3af" }} />
          <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#9ca3af" }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#020617",
              borderColor: "#1f2937",
              borderRadius: 8,
              fontSize: 12
            }}
            labelStyle={{ color: "#e5e7eb", marginBottom: 4 }}
          />
          <Line
            type="monotone"
            dataKey="users"
            stroke="#60a5fa"
            strokeWidth={2}
            dot={{ r: 3, strokeWidth: 1, stroke: "#bfdbfe", fill: "#1d4ed8" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

