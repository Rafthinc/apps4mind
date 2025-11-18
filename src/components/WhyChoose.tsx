import { Card } from "./ui/card";
import { Brain, BookOpen, Sparkles } from "lucide-react";

export function WhyChoose() {
  const benefits = [
    {
      icon: Brain,
      title: "Psychology-Specific Language",
      description: "Not marketing clichés. Real therapeutic language that resonates with your clients and reflects your professional approach.",
      color: "text-teal-600",
      bgColor: "bg-teal-50"
    },
    {
      icon: BookOpen,
      title: "Therapeutic Structure",
      description: "Journals, CBT worksheets, educational content, and tools designed with clinical psychology principles in mind.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      icon: Sparkles,
      title: "Created by a Therapist",
      description: "Built by someone who understands psychotherapy, nutrition, and IT. Your vision translated into reality.",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">
            Why Choose a Psychology-Focused Website?
          </h2>
          <p className="text-xl text-slate-600">
            Your practice deserves more than a generic template. Get a website that truly understands mental health.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card 
                key={index} 
                className="p-8 hover:shadow-xl transition-shadow duration-300 border-slate-200 rounded-2xl"
              >
                <div className={`w-16 h-16 ${benefit.bgColor} rounded-2xl flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${benefit.color}`} />
                </div>
                <h3 className="text-xl text-slate-900 mb-4">{benefit.title}</h3>
                <p className="text-slate-600 leading-relaxed">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
