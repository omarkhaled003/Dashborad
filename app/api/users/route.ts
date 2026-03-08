import { NextResponse } from "next/server";
import type { UserRow } from "@/lib/features/dataSlice";

const MOCK_USERS: UserRow[] = [
  {
    id: 1,
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    role: "Admin",
    status: "Active",
    lastActive: "2026-03-07",
    usage: 92
  },
  {
    id: 2,
    name: "Maria Garcia",
    email: "maria.garcia@example.com",
    role: "Manager",
    status: "Active",
    lastActive: "2026-03-06",
    usage: 78
  },
  {
    id: 3,
    name: "James Lee",
    email: "james.lee@example.com",
    role: "Viewer",
    status: "Invited",
    lastActive: "2026-03-01",
    usage: 12
  },
  {
    id: 4,
    name: "Priya Patel",
    email: "priya.patel@example.com",
    role: "Manager",
    status: "Active",
    lastActive: "2026-03-05",
    usage: 63
  },
  {
    id: 5,
    name: "Liam Smith",
    email: "liam.smith@example.com",
    role: "Viewer",
    status: "Suspended",
    lastActive: "2025-12-15",
    usage: 5
  },
  {
    id: 6,
    name: "Emma Wilson",
    email: "emma.wilson@example.com",
    role: "Viewer",
    status: "Active",
    lastActive: "2026-03-03",
    usage: 55
  },
  {
    id: 7,
    name: "Noah Brown",
    email: "noah.brown@example.com",
    role: "Admin",
    status: "Active",
    lastActive: "2026-03-07",
    usage: 88
  },
  {
    id: 8,
    name: "Sophia Davis",
    email: "sophia.davis@example.com",
    role: "Manager",
    status: "Invited",
    lastActive: "2026-02-28",
    usage: 36
  },
  {
    id: 9,
    name: "Oliver Miller",
    email: "oliver.miller@example.com",
    role: "Viewer",
    status: "Active",
    lastActive: "2026-03-02",
    usage: 49
  },
  {
    id: 10,
    name: "Isabella Martinez",
    email: "isabella.martinez@example.com",
    role: "Viewer",
    status: "Active",
    lastActive: "2026-03-04",
    usage: 71
  },
  {
    id: 11,
    name: "William Taylor",
    email: "william.taylor@example.com",
    role: "Manager",
    status: "Active",
    lastActive: "2026-03-06",
    usage: 81
  },
  {
    id: 12,
    name: "Ava Anderson",
    email: "ava.anderson@example.com",
    role: "Viewer",
    status: "Invited",
    lastActive: "2026-02-25",
    usage: 24
  }
];

export async function GET() {
  return NextResponse.json(MOCK_USERS);
}

