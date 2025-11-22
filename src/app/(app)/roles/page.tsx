"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";
import Link from "next/link";

// Type definitions
interface Role {
  id: string;
  title: string;
  department: string;
  status: "Active" | "On Hold" | "Draft";
  candidateCount: number;
  interviewCount: number;
  postedDate: string;
}

// Mock roles data
const roles: Role[] = [
  {
    id: "1",
    title: "Senior Software Engineer",
    department: "Engineering",
    status: "Active",
    candidateCount: 12,
    interviewCount: 5,
    postedDate: "2 weeks ago",
  },
  {
    id: "2",
    title: "Product Manager",
    department: "Product",
    status: "Active",
    candidateCount: 8,
    interviewCount: 3,
    postedDate: "1 week ago",
  },
  {
    id: "3",
    title: "Senior Designer",
    department: "Design",
    status: "On Hold",
    candidateCount: 15,
    interviewCount: 2,
    postedDate: "3 weeks ago",
  },
  {
    id: "4",
    title: "Marketing Manager",
    department: "Marketing",
    status: "Draft",
    candidateCount: 0,
    interviewCount: 0,
    postedDate: "2 days ago",
  },
];

// Status badge mapping
const getStatusBadge = (status: Role["status"]) => {
  switch (status) {
    case "Active":
      return <Badge className="bg-green-600">Active</Badge>;
    case "On Hold":
      return <Badge className="bg-amber-500">On Hold</Badge>;
    case "Draft":
      return <Badge variant="secondary">Draft</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

// Format stats text
const formatStats = (candidateCount: number, interviewCount: number): string => {
  const candidates = candidateCount === 1 ? "candidate" : "candidates";
  const interviews = interviewCount === 1 ? "interview" : "interviews";
  
  if (candidateCount === 0 && interviewCount === 0) {
    return "0 candidates • 0 interviews";
  }
  
  return `${candidateCount} ${candidates} • ${interviewCount} ${interviews} scheduled`;
};

export default function RolesPage() {
  const handleCardClick = (role: Role) => {
    console.log("Role clicked:", role);
    // TODO: Navigate to role details page
  };

  return (
    <div className="space-y-6">
      {/* Page Header with Create Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Open Roles</h1>
          <p className="text-muted-foreground mt-2">
            Manage your active job postings
          </p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
          <Link href="/roles/new">
            <Plus className="mr-2 h-4 w-4" />
            Create New Role
          </Link>
        </Button>
      </div>

      {/* Roles Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {roles.map((role) => (
          <Card
            key={role.id}
            className="hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => handleCardClick(role)}
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">
                    {role.department}
                  </p>
                  <CardTitle className="text-xl mb-2">{role.title}</CardTitle>
                </div>
                {getStatusBadge(role.status)}
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  {formatStats(role.candidateCount, role.interviewCount)}
                </p>
                <p className="text-xs text-muted-foreground">
                  Posted {role.postedDate}
                </p>
              </div>
            </CardContent>
            <CardFooter>
              <Button
                variant="outline"
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCardClick(role);
                }}
              >
                View Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Empty State (if needed) */}
      {roles.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">
            No roles yet. Create your first role to get started.
          </p>
          <Button asChild>
            <Link href="/roles/new">
              <Plus className="mr-2 h-4 w-4" />
              Create New Role
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
