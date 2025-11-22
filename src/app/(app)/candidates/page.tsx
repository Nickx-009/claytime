"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Plus } from "lucide-react";
import Link from "next/link";

// Type definitions
type CandidateStage = "New" | "Phone Screen" | "Technical Interview" | "Portfolio Review" | "Panel Interview" | "Offer Extended" | "Rejected";

interface Candidate {
  id: string;
  name: string;
  role: string;
  stage: CandidateStage;
  appliedDate: string;
  score: number | null; // null if not scored
}

// Mock candidates data
const allCandidates: Candidate[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Senior Engineer",
    stage: "Technical Interview",
    appliedDate: "2 days ago",
    score: 8.5,
  },
  {
    id: "2",
    name: "Mike Chen",
    role: "Product Manager",
    stage: "Panel Interview",
    appliedDate: "1 week ago",
    score: 9.0,
  },
  {
    id: "3",
    name: "Emily Davis",
    role: "Senior Designer",
    stage: "Portfolio Review",
    appliedDate: "3 days ago",
    score: 7.5,
  },
  {
    id: "4",
    name: "James Wilson",
    role: "Senior Engineer",
    stage: "Phone Screen",
    appliedDate: "1 day ago",
    score: 8.0,
  },
  {
    id: "5",
    name: "Lisa Brown",
    role: "Marketing Manager",
    stage: "New",
    appliedDate: "5 hours ago",
    score: null,
  },
  {
    id: "6",
    name: "David Lee",
    role: "Product Manager",
    stage: "Offer Extended",
    appliedDate: "2 weeks ago",
    score: 9.5,
  },
  // Additional candidates to match tab counts
  {
    id: "7",
    name: "Alex Martinez",
    role: "Frontend Developer",
    stage: "New",
    appliedDate: "1 day ago",
    score: null,
  },
  {
    id: "8",
    name: "Rachel Kim",
    role: "UX Designer",
    stage: "New",
    appliedDate: "3 days ago",
    score: null,
  },
  {
    id: "9",
    name: "Tom Anderson",
    role: "Backend Engineer",
    stage: "New",
    appliedDate: "4 days ago",
    score: null,
  },
  {
    id: "10",
    name: "Jessica White",
    role: "Data Scientist",
    stage: "New",
    appliedDate: "6 hours ago",
    score: null,
  },
  {
    id: "11",
    name: "Robert Taylor",
    role: "DevOps Engineer",
    stage: "Offer Extended",
    appliedDate: "1 week ago",
    score: 9.2,
  },
  {
    id: "12",
    name: "Amanda Garcia",
    role: "QA Engineer",
    stage: "Rejected",
    appliedDate: "1 week ago",
    score: 6.5,
  },
];

// Stage badge mapping
const getStageBadge = (stage: CandidateStage) => {
  switch (stage) {
    case "New":
      return <Badge className="bg-blue-600">New</Badge>;
    case "Phone Screen":
      return <Badge className="bg-purple-600">Phone Screen</Badge>;
    case "Technical Interview":
    case "Portfolio Review":
    case "Panel Interview":
      return <Badge className="bg-amber-500">{stage}</Badge>;
    case "Offer Extended":
      return <Badge className="bg-green-600">Offer Extended</Badge>;
    case "Rejected":
      return <Badge variant="destructive">Rejected</Badge>;
    default:
      return <Badge>{stage}</Badge>;
  }
};

// Filter candidates by stage category
const filterCandidates = (candidates: Candidate[], filter: string): Candidate[] => {
  if (filter === "All") {
    return candidates;
  }
  
  switch (filter) {
    case "New":
      return candidates.filter((c) => c.stage === "New");
    case "Interviewing":
      return candidates.filter((c) =>
        ["Phone Screen", "Technical Interview", "Portfolio Review", "Panel Interview"].includes(c.stage)
      );
    case "Offer":
      return candidates.filter((c) => c.stage === "Offer Extended");
    case "Rejected":
      return candidates.filter((c) => c.stage === "Rejected");
    default:
      return candidates;
  }
};

// Get count for each filter
const getFilterCount = (candidates: Candidate[], filter: string): number => {
  return filterCandidates(candidates, filter).length;
};

export default function CandidatesPage() {
  const [activeTab, setActiveTab] = useState("All");
  const filteredCandidates = filterCandidates(allCandidates, activeTab);

  const handleView = (candidate: Candidate) => {
    console.log("View candidate:", candidate);
    // TODO: Navigate to candidate details page
  };

  return (
    <div className="space-y-6">
      {/* Page Header with Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Candidates</h1>
          <p className="text-muted-foreground mt-2">
            Track applicants across all roles
          </p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
          <Link href="/candidates/new">
            <Plus className="mr-2 h-4 w-4" />
            Add Candidate
          </Link>
        </Button>
      </div>

      {/* Filter Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="All">
            All ({getFilterCount(allCandidates, "All")})
          </TabsTrigger>
          <TabsTrigger value="New">
            New ({getFilterCount(allCandidates, "New")})
          </TabsTrigger>
          <TabsTrigger value="Interviewing">
            Interviewing ({getFilterCount(allCandidates, "Interviewing")})
          </TabsTrigger>
          <TabsTrigger value="Offer">
            Offer ({getFilterCount(allCandidates, "Offer")})
          </TabsTrigger>
          <TabsTrigger value="Rejected">
            Rejected ({getFilterCount(allCandidates, "Rejected")})
          </TabsTrigger>
        </TabsList>

        {/* Candidates Table */}
        <TabsContent value={activeTab} className="mt-6">
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Candidate</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Stage</TableHead>
                      <TableHead>Applied</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredCandidates.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No candidates found in this category.
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredCandidates.map((candidate) => (
                        <TableRow
                          key={candidate.id}
                          className="hover:bg-muted/50 transition-colors"
                        >
                          <TableCell className="font-medium">
                            {candidate.name}
                          </TableCell>
                          <TableCell>{candidate.role}</TableCell>
                          <TableCell>{getStageBadge(candidate.stage)}</TableCell>
                          <TableCell className="text-muted-foreground">
                            {candidate.appliedDate}
                          </TableCell>
                          <TableCell>
                            {candidate.score !== null ? (
                              <span className="font-medium">
                                {candidate.score}/10
                              </span>
                            ) : (
                              <span className="text-muted-foreground">-</span>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleView(candidate)}
                            >
                              View
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
