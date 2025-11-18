import { Button } from "./ui/button";
import { Brain, Heart, Sparkles } from "lucide-react";

export function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 via-teal-900 to-slate-900 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-20 w-72 h-72 bg-teal-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-20 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
        <Brain className="absolute top-1/4 left-1/4 w-32 h-32 text-teal-300 opacity-5" />
        <Heart className="absolute bottom-1/4 right-1/4 w-40 h-40 text-emerald-300 opacity-5" />
        <Sparkles className="absolute top-1/2 right-1/3 w-24 h-24 text-blue-300 opacity-5" />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white mb-6 leading-tight">
          Ready for a website that represents your therapeutic style?
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Let's create a digital presence that truly understands mental health
          and connects with your clients.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            className="bg-teal-500 hover:bg-teal-600 text-white rounded-full px-10 shadow-lg hover:shadow-xl transition-all"
          >
            Contact Me
          </Button>
          {/* <Button 
            size="lg"
            variant="outline"
            className="border-2 border-white/30 text-white hover:bg-white/10 rounded-full px-10"
          >
            Request a Quote
          </Button> */}
        </div>

        {/* Trust indicators */}
        <div className="mt-12 flex flex-wrap justify-center gap-8 text-slate-300 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
            <span>10+ Years CBT Certified Therapist & Nutritionist</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
            <span>10+ Years IT Experience</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
            <span>Psychology & Nutrition Expert</span>
          </div>
        </div>
      </div>
    </section>
  );
}
