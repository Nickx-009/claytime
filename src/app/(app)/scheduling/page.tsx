"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Copy, MapPin, Link as LinkIcon, Lock } from "lucide-react";
import Link from "next/link";

// Type definitions
type InterviewType = "Technical Interview" | "Panel Interview" | "Portfolio Review" | "Phone Screen";

interface Interview {
  id: string;
  time: string;
  candidateName: string;
  type: InterviewType;
  location: string;
  date: "today" | "tomorrow";
}

interface SchedulingLink {
  id: string;
  type: "Evergreen" | "One-Time";
  title: string;
  url: string;
  stats?: string;
  statusText?: string;
}

// Mock interviews data
const interviews: Interview[] = [
  {
    id: "1",
    time: "2:00 PM",
    candidateName: "Sarah Johnson",
    type: "Technical Interview",
    location: "Conference Room 3A",
    date: "today",
  },
  {
    id: "2",
    time: "4:00 PM",
    candidateName: "Mike Chen",
    type: "Panel Interview",
    location: "Conference Room B",
    date: "today",
  },
  {
    id: "3",
    time: "10:00 AM",
    candidateName: "Emily Davis",
    type: "Portfolio Review",
    location: "Design Studio",
    date: "tomorrow",
  },
  {
    id: "4",
    time: "3:00 PM",
    candidateName: "James Wilson",
    type: "Phone Screen",
    location: "Remote/Zoom",
    date: "tomorrow",
  },
];

// Mock scheduling links data
const schedulingLinks: SchedulingLink[] = [
  {
    id: "1",
    type: "Evergreen",
    title: "Recruiter Screen Link",
    url: "claytime.com/book/recruiter-screen-xyz",
    stats: "42 bookings this month",
  },
  {
    id: "2",
    type: "One-Time",
    title: "Senior Engineer Panel",
    url: "claytime.com/book/panel-abc123",
    statusText: "Expires after 1 use",
  },
];

// Interview type badge mapping
const getInterviewTypeBadge = (type: InterviewType) => {
  switch (type) {
    case "Technical Interview":
      return <Badge className="bg-blue-600">Technical Interview</Badge>;
    case "Panel Interview":
      return <Badge className="bg-purple-600">Panel Interview</Badge>;
    case "Portfolio Review":
      return <Badge className="bg-amber-500">Portfolio Review</Badge>;
    case "Phone Screen":
      return <Badge className="bg-green-600">Phone Screen</Badge>;
    default:
      return <Badge>{type}</Badge>;
  }
};

// Link type badge mapping
const getLinkTypeBadge = (type: SchedulingLink["type"]) => {
  switch (type) {
    case "Evergreen":
      return <Badge className="bg-blue-600">Evergreen</Badge>;
    case "One-Time":
      return (
        <Badge className="bg-purple-600">One-Time</Badge>
      );
    default:
      return <Badge>{type}</Badge>;
  }
};

// Get interviews by date
const getInterviewsByDate = (date: "today" | "tomorrow"): Interview[] => {
  return interviews.filter((interview) => interview.date === date);
};

// Format date label
const getDateLabel = (date: "today" | "tomorrow"): string => {
  if (date === "today") {
    return "Today, December 20";
  }
  return "Tomorrow, December 21";
};

export default function SchedulingPage() {
  const todayInterviews = getInterviewsByDate("today");
  const tomorrowInterviews = getInterviewsByDate("tomorrow");

  const handleCopyLink = (url: string) => {
    navigator.clipboard.writeText(`https://${url}`).then(() => {
      console.log("Link copied!");
    });
  };

  const handleReschedule = (interview: Interview) => {
    console.log("Reschedule interview:", interview);
    // TODO: Open reschedule modal
  };

  const handleCancel = (interview: Interview) => {
    console.log("Cancel interview:", interview);
    // TODO: Open cancel confirmation
  };

  return (
    <div className="space-y-6">
      {/* Page Header with Schedule Button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Interview Scheduling</h1>
          <p className="text-muted-foreground mt-2">
            Coordinate and manage interviews
          </p>
        </div>
        <Button asChild className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
          <Link href="/scheduling/new">
            <Calendar className="mr-2 h-4 w-4" />
            Schedule New Interview
          </Link>
        </Button>
      </div>

      {/* Two-Column Layout */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* LEFT COLUMN: Upcoming Interviews */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Upcoming Interviews</h2>

            {/* Today's Interviews */}
            {todayInterviews.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">{getDateLabel("today")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {todayInterviews.map((interview) => (
                    <div
                      key={interview.id}
                      className="border-l-4 border-blue-600 pl-4 py-3 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl font-bold">{interview.time}</span>
                            <span className="text-lg font-medium">
                              {interview.candidateName}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            {getInterviewTypeBadge(interview.type)}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{interview.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleReschedule(interview)}
                        >
                          Reschedule
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancel(interview)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Tomorrow's Interviews */}
            {tomorrowInterviews.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{getDateLabel("tomorrow")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tomorrowInterviews.map((interview) => (
                    <div
                      key={interview.id}
                      className="border-l-4 border-gray-300 pl-4 py-3 space-y-2"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="text-2xl font-bold">{interview.time}</span>
                            <span className="text-lg font-medium">
                              {interview.candidateName}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mb-2">
                            {getInterviewTypeBadge(interview.type)}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <MapPin className="h-4 w-4" />
                            <span>{interview.location}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleReschedule(interview)}
                        >
                          Reschedule
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCancel(interview)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}

            {/* Empty State */}
            {todayInterviews.length === 0 && tomorrowInterviews.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  <p>No upcoming interviews scheduled.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Scheduling Links */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">Your Scheduling Links</h2>

            <div className="space-y-4">
              {schedulingLinks.map((link) => (
                <Card key={link.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          {getLinkTypeBadge(link.type)}
                          {link.type === "Evergreen" ? (
                            <LinkIcon className="h-4 w-4 text-muted-foreground" />
                          ) : (
                            <Lock className="h-4 w-4 text-muted-foreground" />
                          )}
                        </div>
                        <CardTitle className="text-lg">{link.title}</CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div>
                      <p className="text-sm font-mono text-muted-foreground break-all">
                        {link.url}
                      </p>
                    </div>
                    {link.stats && (
                      <p className="text-sm text-muted-foreground">{link.stats}</p>
                    )}
                    {link.statusText && (
                      <p className="text-sm text-muted-foreground">{link.statusText}</p>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopyLink(link.url)}
                      className="w-full"
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Link
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Empty State */}
            {schedulingLinks.length === 0 && (
              <Card>
                <CardContent className="py-8 text-center text-muted-foreground">
                  <p>No scheduling links created yet.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
