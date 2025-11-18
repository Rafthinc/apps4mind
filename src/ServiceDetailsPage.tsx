import {
  ArrowLeft,
  ArrowRight,
  Brain,
  Apple,
  Sparkles,
  LayoutTemplate,
  Code2,
  MessageCircle,
  Lightbulb,
  Code,
  Rocket,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Card } from "./components/ui/card";
import { Button } from "./components/ui/button";

export function ServiceDetailsPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* ================= HERO – în stilul paginii principale ================= */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid gap-12 lg:grid-cols-[1.1fr,0.9fr] items-center">
          {/* Col stânga – text */}
          <div>
            {/* Back link */}
            <button
              onClick={() => navigate("/")}
              className="mb-4 flex items-center gap-2 text-xs sm:text-sm text-teal-300 hover:text-teal-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to main page</span>
            </button>

            {/* Badge mic, ca pe pagina principală */}
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-1.5 mb-6">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-teal-500/20 text-teal-300 text-xs">
                <Code2 className="w-3.5 h-3.5" />
              </span>
              <span className="text-xs sm:text-sm text-slate-100">
                Psychology-Focused Web Applications
              </span>
            </div>

            {/* Titlu mare */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight mb-5">
              Specialized Web Apps for
              <br />
              <span className="text-teal-300">
                Therapists &amp; Psychologists
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-100 max-w-xl mb-4">
              Custom web applications designed around CBT, Psychoanalysis, Child
              Therapy and Psychonutrition — emotion journals, thought records,
              cognitive tools, nutrition trackers and parent resources.
            </p>

            <p className="text-xs sm:text-sm text-slate-200 max-w-xl mb-8">
              Unlike generic templates, these platforms extend your therapeutic
              work with interactive tools your clients can use between sessions.
            </p>

            {/* Butoane */}
            <div className="flex flex-wrap gap-3">
              <Button
                className="rounded-full px-6 py-2 bg-teal-500 hover:bg-teal-400 text-sm"
                onClick={() => navigate("/#portfolio")}
              >
                View Portfolio
              </Button>
              <Button
                variant="outline"
                className="rounded-full px-6 py-2 border-teal-300 text-teal-100 text-sm hover:bg-white/10"
                onClick={() => navigate("/#contact")}
              >
                Request a Collaboration Call
              </Button>
            </div>
          </div>

          {/* Col dreapta – card „feature” ca în hero-ul principal */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl bg-slate-900/60 border border-white/10 h-full flex items-center justify-center">
              {/* Aici poți pune imaginea ta reală; momentan un placeholder simplu */}
              <div className="p-8 sm:p-10 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-teal-500/20 mb-4">
                  <Brain className="w-7 h-7 text-teal-300" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2">
                  Therapeutic approach meets modern web technology
                </h3>
                <p className="text-xs sm:text-sm text-slate-200">
                  Every screen, button and flow is grounded in real therapeutic
                  practice, not in random UX patterns.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY THIS PAGE / BENEFITS ================= */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
              Why a Custom Web Application, Not Just a Website?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-3xl mx-auto">
              Your practice deserves more than a static presentation page. A
              custom web app becomes part of your therapeutic toolbox.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="rounded-2xl border-slate-200 shadow-sm p-6">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center mb-4">
                <Brain className="w-6 h-6 text-teal-600" />
              </div>
              <h3 className="text-base font-semibold mb-2">
                Built on Real Psychology
              </h3>
              <p className="text-sm text-slate-700">
                Journals, CBT exercises, psychoanalytic tools and child-friendly
                games based on therapeutic models, not marketing clichés.
              </p>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm p-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4">
                <Apple className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-base font-semibold mb-2">
                Integrated with Nutrition
              </h3>
              <p className="text-sm text-slate-700">
                Food journals, emotional eating trackers, hunger/satiety scales
                and mindful eating tasks for psychonutrition work.
              </p>
            </Card>

            <Card className="rounded-2xl border-slate-200 shadow-sm p-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-indigo-600" />
              </div>
              <h3 className="text-base font-semibold mb-2">
                Created by a Therapist-Developer
              </h3>
              <p className="text-sm text-slate-700">
                I understand both clinical reasoning and code, so your ideas
                don&apos;t get lost in translation to a generic dev team.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* ================= MAIN MODULES / SERVICES (stil „Services”) ================= */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
              What My Applications Can Include
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-3xl mx-auto">
              Each project is unique, but most of them combine several of these
              modules, adapted to your therapeutic style.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Modul 1 */}
            <Card className="rounded-3xl border border-teal-100 bg-white shadow-sm p-7">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center">
                  <Brain className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    CBT Web Applications
                  </h3>
                  <p className="text-sm text-slate-700">
                    Thought records, emotion trackers, cognitive distortion
                    explorers, behavioral activation planners and
                    psychoeducation.
                  </p>
                </div>
              </div>
            </Card>

            {/* Modul 2 */}
            <Card className="rounded-3xl border border-emerald-100 bg-white shadow-sm p-7">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center">
                  <Apple className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    Psychotherapy + Nutrition Platforms
                  </h3>
                  <p className="text-sm text-slate-700">
                    Food journals connected with mood, emotional eating
                    trackers, hunger/satiety tools, mindful eating tasks and
                    psycho-nutrition resources.
                  </p>
                </div>
              </div>
            </Card>

            {/* Modul 3 */}
            <Card className="rounded-3xl border border-violet-100 bg-white shadow-sm p-7">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-violet-50 flex items-center justify-center">
                  <LayoutTemplate className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    Child &amp; Teen Therapy Tools
                  </h3>
                  <p className="text-sm text-slate-700">
                    Emotion games, visual scales, stories and parent dashboards
                    built specifically for younger clients and their families.
                  </p>
                </div>
              </div>
            </Card>

            {/* Modul 4 */}
            <Card className="rounded-3xl border border-sky-100 bg-white shadow-sm p-7">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-2xl bg-sky-50 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-sky-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    Presentation Websites with Integrated Tools
                  </h3>
                  <p className="text-sm text-slate-700">
                    A professional website for your practice, plus selected
                    interactive modules — journals, quizzes or resources — in
                    one coherent platform.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS – în stilul timeline-ului tău ================= */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-3">
              How We Build Your Application
            </h2>
            <p className="text-sm sm:text-base text-slate-700 max-w-3xl mx-auto">
              A clear, streamlined process that respects your time and your
              clinical priorities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-200 bg-teal-50">
                <MessageCircle className="w-5 h-5 text-teal-600" />
              </div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Step 1
              </p>
              <h3 className="text-sm font-semibold mb-1">Initial discussion</h3>
              <p className="text-xs sm:text-sm text-slate-700">
                We clarify your therapeutic approach, your clients and what you
                want the app to do.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-200 bg-emerald-50">
                <Lightbulb className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Step 2
              </p>
              <h3 className="text-sm font-semibold mb-1">
                Concept &amp; structure
              </h3>
              <p className="text-xs sm:text-sm text-slate-700">
                I map your workflow into screens, flows and interactive
                components.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-200 bg-sky-50">
                <Code className="w-5 h-5 text-sky-600" />
              </div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Step 3
              </p>
              <h3 className="text-sm font-semibold mb-1">Development</h3>
              <p className="text-xs sm:text-sm text-slate-700">
                I implement the application with clean, maintainable code.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50">
                <Rocket className="w-5 h-5 text-indigo-600" />
              </div>
              <p className="text-xs font-semibold text-slate-500 mb-1">
                Step 4
              </p>
              <h3 className="text-sm font-semibold mb-1">
                Launch &amp; adjustments
              </h3>
              <p className="text-xs sm:text-sm text-slate-700">
                We launch, collect feedback, refine and plan next iterations if
                needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA final – în stilul „Ready for a website...” ================= */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-teal-800 to-teal-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-white mb-4">
            Ready for a web app that reflects your therapeutic style?
          </h2>
          <p className="text-sm sm:text-base text-teal-100 max-w-2xl mx-auto mb-8">
            Let&apos;s create a digital platform that truly understands mental
            health work and supports your clients between sessions.
          </p>

          <Button
            size="lg"
            className="bg-teal-500 hover:bg-teal-400 text-white rounded-full px-8 py-5 text-sm sm:text-base inline-flex items-center justify-center"
            onClick={() => navigate("/#contact")}
          >
            Request a collaboration call
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
