"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Check } from "lucide-react";

// Type definitions
interface PricingFeature {
  text: string;
}

interface PricingTier {
  id: string;
  name: string;
  price: string;
  priceSubtext?: string;
  description?: string;
  isPopular?: boolean;
  features: PricingFeature[];
  buttonText: string;
  buttonVariant: "default" | "outline";
  buttonSize?: "default" | "lg";
}

interface FAQ {
  id: string;
  question: string;
  answer: string;
}

// Pricing tiers data
const pricingTiers: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    price: "$99",
    priceSubtext: "/month",
    features: [
      { text: "Up to 50 interviews/month" },
      { text: "1 recruiter seat" },
      { text: "Basic scheduling links" },
      { text: "Email support" },
      { text: "Calendar integration (Google, Outlook)" },
    ],
    buttonText: "Start Free Trial",
    buttonVariant: "outline",
  },
  {
    id: "professional",
    name: "Professional",
    price: "$299",
    priceSubtext: "/month",
    isPopular: true,
    features: [
      { text: "Unlimited interviews" },
      { text: "Up to 5 recruiter seats" },
      { text: "AI features included" },
      { text: "Gatekeeper Architecture" },
      { text: "Slack integration" },
      { text: "Priority support" },
      { text: "ATS integration (1 platform)" },
    ],
    buttonText: "Start Free Trial",
    buttonVariant: "default",
    buttonSize: "lg",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    description: "Contact us for pricing",
    features: [
      { text: "Unlimited everything" },
      { text: "Unlimited seats" },
      { text: "SSO & advanced security" },
      { text: "Dedicated support" },
      { text: "Custom integrations" },
      { text: "Multi-ATS support" },
      { text: "SLA guarantee" },
    ],
    buttonText: "Contact Sales",
    buttonVariant: "outline",
  },
];

// FAQ data
const faqs: FAQ[] = [
  {
    id: "1",
    question: "Is there a free trial?",
    answer:
      "Yes! All plans include a 14-day free trial with full access to features. No credit card required.",
  },
  {
    id: "2",
    question: "Can I change plans later?",
    answer:
      "Absolutely. You can upgrade or downgrade at any time. Changes take effect immediately.",
  },
  {
    id: "3",
    question: "What counts as an 'interview'?",
    answer:
      "An interview is any scheduled meeting between your team and a candidate, regardless of duration or format.",
  },
  {
    id: "4",
    question: "Do you offer annual pricing?",
    answer:
      "Yes! Annual plans save 20%. Contact us for annual pricing details.",
  },
  {
    id: "5",
    question: "What ATS platforms do you integrate with?",
    answer:
      "We currently support Greenhouse, Lever, and Ashby, with more coming soon.",
  },
];

export default function PricingPage() {
  return (
    <div className="space-y-16 sm:space-y-20">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Simple, Transparent Pricing
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground sm:text-xl max-w-2xl mx-auto">
            Choose the plan that fits your team size and needs
          </p>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
          {pricingTiers.map((tier) => (
            <Card
              key={tier.id}
              className={`relative ${
                tier.isPopular
                  ? "border-2 border-primary shadow-xl scale-105 md:scale-100"
                  : ""
              }`}
            >
              {tier.isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold">{tier.name}</CardTitle>
                <div className="mt-4">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold">{tier.price}</span>
                    {tier.priceSubtext && (
                      <span className="text-muted-foreground text-sm">
                        {tier.priceSubtext}
                      </span>
                    )}
                  </div>
                  {tier.description && (
                    <p className="text-sm text-muted-foreground mt-2">
                      {tier.description}
                    </p>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-3">
                  {tier.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">
                        {feature.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  variant={tier.buttonVariant}
                  size={tier.buttonSize || "default"}
                  className={`w-full ${
                    tier.isPopular
                      ? "bg-primary hover:bg-primary/90"
                      : ""
                  }`}
                >
                  {tier.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-8 sm:mb-12">
            Frequently Asked Questions
          </h2>
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={faq.id}
                className="border rounded-lg px-4"
              >
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
