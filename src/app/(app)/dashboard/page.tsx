"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Calendar, Clock, Briefcase, Users, Plus } from "lucide-react";
import Link from "next/link";

// Type definitions
interface StatCard {
  title: string;
  value: string;
  trend: string;
  trendColor: string;
  icon: React.ReactNode;
}

interface Interview {
  candidate: string;
  role: string;
  type: string;
  dateTime: string;
  status: "Scheduled" | "Completed" | "Cancelled";
}

// Stat cards data
const statCards: StatCard[] = [
  {
    title: "Total Interviews",
    value: "24",
    trend: "+12% from last month",
    trendColor: "text-green-600",
    icon: <Calendar className="h-5 w-5" />,
  },
  {
    title: "Scheduled This Week",
    value: "8",
    trend: "+3 from last week",
    trendColor: "text-green-600",
    icon: <Clock className="h-5 w-5" />,
  },
  {
    title: "Active Roles",
    value: "5",
    trend: "2 new this week",
    trendColor: "text-blue-600",
    icon: <Briefcase className="h-5 w-5" />,
  },
  {
    title: "Pending Candidates",
    value: "12",
    trend: "+5 new applicants",
    trendColor: "text-blue-600",
    icon: <Users className="h-5 w-5" />,
  },
];

// Mock interviews data
const interviews: Interview[] = [
  {
    candidate: "Sarah Johnson",
    role: "Senior Engineer",
    type: "Technical",
    dateTime: "Today, 2:00 PM",
    status: "Scheduled",
  },
  {
    candidate: "Mike Chen",
    role: "Product Manager",
    type: "Panel",
    dateTime: "Today, 4:00 PM",
    status: "Scheduled",
  },
  {
    candidate: "Emily Davis",
    role: "Designer",
    type: "Portfolio",
    dateTime: "Yesterday",
    status: "Completed",
  },
  {
    candidate: "James Wilson",
    role: "Engineer",
    type: "Phone Screen",
    dateTime: "Yesterday",
    status: "Completed",
  },
  {
    candidate: "Lisa Brown",
    role: "Marketing",
    type: "Behavioral",
    dateTime: "Dec 18",
    status: "Cancelled",
  },
];

// Badge variant mapping
const getStatusBadge = (status: Interview["status"]) => {
  switch (status) {
    case "Scheduled":
      return <Badge className="bg-blue-600">Scheduled</Badge>;
    case "Completed":
      return <Badge className="bg-green-600">Completed</Badge>;
    case "Cancelled":
      return <Badge variant="secondary">Cancelled</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

export default function DashboardPage() {
  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Overview of your recruiting activity
        </p>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <div className="text-muted-foreground">{stat.icon}</div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs mt-1 ${stat.trendColor}`}>{stat.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Interviews Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Interviews</h2>
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Date/Time</TableHead>
                    <TableHead className="text-right">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {interviews.map((interview, index) => (
                    <TableRow
                      key={index}
                      className="hover:bg-muted/50 transition-colors"
                    >
                      <TableCell className="font-medium">
                        {interview.candidate}
                      </TableCell>
                      <TableCell>{interview.role}</TableCell>
                      <TableCell>{interview.type}</TableCell>
                      <TableCell>{interview.dateTime}</TableCell>
                      <TableCell className="text-right">
                        {getStatusBadge(interview.status)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/roles/new">
              <Plus className="mr-2 h-4 w-4" />
              Create New Role
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/candidates/new">
              <Plus className="mr-2 h-4 w-4" />
              Add Candidate
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/scheduling/new">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule Interview
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
