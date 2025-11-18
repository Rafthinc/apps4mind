import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Globe, Brain, Smile, Apple } from "lucide-react";
import { useState } from "react";
import { ServiceModal } from "./ServiceModal";
import { useNavigate } from "react-router-dom";

export function Services() {
  const navigate = useNavigate();

  const services = [
    {
      icon: Globe,
      title: "Presentation Websites for Therapists",
      description:
        "Professional websites showcasing your services, therapeutic approach, training, articles, and contact information. Clean, trustworthy, and client-focused.",
      color: "text-teal-600",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200",
    },
    {
      icon: Brain,
      title: "CBT Web Applications",
      description:
        "Interactive cognitive-behavioral therapy tools including thought records, cognitive distortion quizzes, emotion tracking, and behavioral activation worksheets.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
    },
    {
      icon: Smile,
      title: "Child & Teen Therapy Websites",
      description:
        "Engaging platforms with stories, characters, emotion exploration games, and parent resources. Age-appropriate design that makes therapy accessible to young minds.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
    },
    {
      icon: Apple,
      title: "Psychotherapy + Nutrition Platforms",
      description:
        "Integrated solutions with food journals, emotional eating tools, psycho-nutritional articles, and mindful eating resources for holistic wellness.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">
            Services
          </h2>
          <p className="text-xl text-slate-600">
            Tailored web solutions for every aspect of mental health practice
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className={`p-8 hover:shadow-xl transition-all duration-300 border-2 ${service.borderColor} rounded-2xl group hover:-translate-y-1`}
              >
                <div
                  className={`w-16 h-16 ${service.bgColor} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                >
                  <Icon className={`w-8 h-8 ${service.color}`} />
                </div>
                <h3 className="text-2xl text-slate-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a
                  href="https://apps4mind-more-info.netlify.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button
                    variant="ghost"
                    className={`${service.color} hover:${service.bgColor} px-0`}
                  >
                    Learn More →
                  </Button>
                </a>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
