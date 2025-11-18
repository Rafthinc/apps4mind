import { MessageCircle, Layout, Code, Rocket } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      icon: MessageCircle,
      title: "Initial Discussion",
      description: "Understanding your therapeutic approach, target audience, and vision for your online presence.",
      color: "text-teal-600",
      bgColor: "bg-teal-50",
      borderColor: "border-teal-200"
    },
    {
      icon: Layout,
      title: "Concept & Structure",
      description: "Creating the website plan, information architecture, and design direction that reflects your practice.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200"
    },
    {
      icon: Code,
      title: "Development",
      description: "Building the website in React + Tailwind CSS with clean code, fast performance, and responsive design.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200"
    },
    {
      icon: Rocket,
      title: "Launch & Adjustments",
      description: "Deployment, final tuning, and ensuring everything works perfectly for you and your clients.",
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
      borderColor: "border-emerald-200"
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">
            How It Works
          </h2>
          <p className="text-xl text-slate-600">
            A streamlined process designed to bring your vision to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Connector line - hidden on mobile, shown on desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-gradient-to-r from-slate-300 to-slate-200 z-0"></div>
                )}

                <div className="relative z-10">
                  <div className={`w-16 h-16 ${step.bgColor} rounded-2xl flex items-center justify-center mb-6 mx-auto border-2 ${step.borderColor}`}>
                    <Icon className={`w-8 h-8 ${step.color}`} />
                  </div>

                  <div className="text-center">
                    <div className="inline-flex items-center justify-center w-8 h-8 bg-slate-900 text-white rounded-full mb-4">
                      {index + 1}
                    </div>
                    <h3 className="text-xl text-slate-900 mb-3">{step.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
