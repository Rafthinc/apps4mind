import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Brain, Heart } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-teal-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-white space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/20 rounded-full border border-teal-400/30">
              <Heart className="w-4 h-4 text-teal-300" />
              <span className="text-sm text-teal-200">
                Psychology-Focused Development
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Specialized Websites & Web Apps for{" "}
              <span className="text-teal-300">
                Psychologists and Therapists
              </span>
            </h1>

            <p className="text-xl text-slate-300">
              Custom platforms for CBT, Psychoanalysis, Child Therapy and
              Psychonutrition — including emotion journals, thought records,
              cognitive tools and nutrition trackers.
            </p>

            <p className="text-xl text-slate-300">
              Built by a Psychologist, Cognitive-Behavioral Therapist & IT
              Developer.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-8"
                onClick={() =>
                  document
                    .getElementById("portfolio")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                View Portfolio
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 hover:bg-white/10 rounded-full px-8"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Request a Collaboration Call
              </Button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-teal-300" />
                <span className="text-sm text-slate-300">
                  10+ Years CBT & Nutritionist Specialist
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="w-5 h-5 text-teal-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                  />
                </svg>
                <span className="text-sm text-slate-300">
                  10+ Years IT Developer
                </span>
              </div>
            </div>
          </div>

          {/* Right content - Hero image */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758873268053-675432cd8922?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVyYXB5JTIwb2ZmaWNlJTIwbW9kZXJufGVufDF8fHx8MTc2MzExNTIxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern therapy office"
                className="w-full h-auto"
              />
              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-teal-900/30 to-transparent"></div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-6 max-w-xs hidden lg:block">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6 text-teal-600" />
                </div>
                <div>
                  <p className="text-slate-600 text-sm">
                    Therapeutic approach meets
                  </p>
                  <p className="text-slate-900">Modern web technology</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
