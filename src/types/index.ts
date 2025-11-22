// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export type UserRole = "admin" | "recruiter" | "hiring_manager";

// Organization Types
export interface Organization {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

// Job/Role Types
export interface Job {
  id: string;
  title: string;
  description: string;
  organizationId: string;
  status: JobStatus;
  createdAt: string;
  updatedAt: string;
}

export type JobStatus = "draft" | "published" | "closed" | "archived";

// Candidate Types
export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

// Scheduling Types
export interface Schedule {
  id: string;
  jobId: string;
  type: ScheduleType;
  linkType: LinkType;
  link?: string;
  expiresAt?: string;
  autoDeactivate: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export type ScheduleType = "recruiter_screen" | "panel_interview" | "onsite_interview";
export type LinkType = "evergreen" | "one_time";

export interface ScheduleSlot {
  id: string;
  scheduleId: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  createdAt: string;
}

export interface ScheduleBooking {
  id: string;
  scheduleId: string;
  slotId: string;
  candidateId: string;
  status: BookingStatus;
  bookedAt: string;
  createdAt: string;
}

export type BookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

