"use client";

import { Card, CardContent } from "@/components/ui/card";

// Type definitions
interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
  iconBg: string; // Tailwind gradient class
}

// Features data
const features: Feature[] = [
  {
    id: "1",
    title: "Gatekeeper Architecture",
    description:
      "Unique one-time expiring links protect your hiring process. Public evergreen links for recruiter screens, protected single-use links for panel and onsite interviews that auto-deactivate after booking to prevent misuse.",
    icon: "🔒",
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
  },
  {
    id: "2",
    title: "AI Calendar Intelligence",
    description:
      "Smart scheduling that learns your preferences, avoids calendar fragmentation, respects focus time, and suggests optimal interview times based on interviewer energy and availability patterns.",
    icon: "🤖",
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
  {
    id: "3",
    title: "Intelligent Panel Assembly",
    description:
      "Automatically compose balanced interview panels with diversity, expertise matching, and load balancing. No more scheduling the same three people for every interview.",
    icon: "👥",
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
  },
  {
    id: "4",
    title: "Multi-Person Coordination",
    description:
      "Effortlessly coordinate round-robin pools, panel interviews, and sequential onsite loops. ClayTime handles availability intersection and conflict resolution automatically.",
    icon: "📅",
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
  {
    id: "5",
    title: "Recruiter Copilot",
    description:
      "Proactive AI assistant that predicts candidate ghosting, optimizes your daily workflow, drafts white-glove outreach for executive candidates, and provides actionable scheduling suggestions.",
    icon: "🎯",
    iconBg: "bg-gradient-to-br from-blue-500 to-blue-600",
  },
  {
    id: "6",
    title: "Deep ATS Integration",
    description:
      "Seamless two-way sync with Greenhouse, Lever, and Ashby. Not just data sync—full workflow orchestration that updates candidate stages, logs activities, and maintains process integrity.",
    icon: "🔄",
    iconBg: "bg-gradient-to-br from-purple-500 to-purple-600",
  },
];

export default function FeaturesPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Features Built for Modern Recruiting Teams
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl max-w-2xl mx-auto">
            ClayTime combines intelligent scheduling, AI coordination, and workflow
            automation to eliminate interview bottlenecks.
          </p>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-20">
        <div className="space-y-16 sm:space-y-20">
          {features.map((feature, index) => {
            const isEven = index % 2 === 1; // Even index (0-based) means right layout

            return (
              <Card
                key={feature.id}
                className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardContent className="p-0">
                  <div
                    className={`grid gap-8 lg:gap-12 ${
                      isEven
                        ? "lg:grid-cols-[1fr_200px]"
                        : "lg:grid-cols-[200px_1fr]"
                    } items-center`}
                  >
                    {/* Icon - Left or Right based on index */}
                    {!isEven && (
                      <div className="flex justify-center lg:justify-start order-1 lg:order-1">
                        <div
                          className={`${feature.iconBg} w-48 h-48 sm:w-56 sm:h-56 rounded-2xl flex items-center justify-center shadow-lg`}
                        >
                          <span className="text-6xl sm:text-7xl">{feature.icon}</span>
                        </div>
                      </div>
                    )}

                    {/* Content */}
                    <div
                      className={`space-y-4 px-6 py-8 sm:px-8 sm:py-10 ${
                        isEven ? "order-1 lg:order-1" : "order-2 lg:order-2"
                      }`}
                    >
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        {feature.title}
                      </h2>
                      <p className="text-base sm:text-lg leading-7 text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>

                    {/* Icon - Right side for even indices */}
                    {isEven && (
                      <div className="flex justify-center lg:justify-end order-2 lg:order-2">
                        <div
                          className={`${feature.iconBg} w-48 h-48 sm:w-56 sm:h-56 rounded-2xl flex items-center justify-center shadow-lg`}
                        >
                          <span className="text-6xl sm:text-7xl">{feature.icon}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
