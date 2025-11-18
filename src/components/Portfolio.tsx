import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink } from "lucide-react";

export function Portfolio() {
  const projects = [
    {
      title: "Psychoanalysis Website Template",
      description:
        "Elegant website exploring dream symbolism, psychoanalytic concepts, and therapeutic articles. Dark, sophisticated atmosphere with classic couch imagery.",
      image:
        "https://images.unsplash.com/photo-1758273240373-370993d0275d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwc3ljaG90aGVyYXB5JTIwc2Vzc2lvbnxlbnwxfHx8fDE3NjMwOTg1NDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Psychoanalysis", "Articles", "Dark Theme"],
      link: "https://psychoanalyst-template.netlify.app/",
    },
    {
      title: "CBT for Adults – Thought Lab",
      description:
        "Interactive CBT platform with thought records, cognitive distortion quizzes, and behavioral exercises. Clean, professional interface for adults.",
      image:
        "https://images.unsplash.com/photo-1698434156104-2da1eb44062d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2duaXRpdmUlMjB0aGVyYXB5JTIwbm90ZWJvb2t8ZW58MXx8fHwxNzYzMTE1MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["CBT", "Interactive", "Worksheets"],
      link: "https://psihoterapie-nutritie.ro/",
    },
    {
      title: "CBT Kids & Teens – Emotion Explorer",
      description:
        "Child-friendly therapy platform with animated characters, emotion identification games, coping stories, and resources for parents and caregivers.",
      image:
        "https://images.unsplash.com/photo-1545558014-8692077e9b5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZCUyMHRoZXJhcHklMjB0b3lzfGVufDF8fHx8MTc2MzExNTIxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Children", "Games", "Education"],
      link: "https://child-therapy.netlify.app/",
    },
    {
      title: "Mindful Nutrition & Therapy Platform",
      description:
        "Holistic platform combining food journaling, emotional eating awareness, psycho-nutrition content, and mindful eating practices.",
      image:
        "https://images.unsplash.com/photo-1758523418162-97e39cf60624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwZm9vZCUyMGpvdXJuYWx8ZW58MXx8fHwxNzYzMTE1MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Nutrition", "Journaling", "Mindfulness"],
      link: "https://psycho-nutrition.netlify.app/",
    },
    {
      title: "Professional Nutrition",
      description:
        "Personalized Nutrition for a Healthier, Stronger You. Evidence-based meal plans, lifestyle guidance, and long-term nutrition strategies.",
      image:
        "https://images.unsplash.com/photo-1605034298551-baacf17591d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGh5JTIwc2FsYWQlMjBib3dsJTIwZnJlc2h8ZW58MXx8fHwxNzYzMTI4NTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      tags: ["Nutrition", "Journaling", "Mindfulness"],
      link: "https://professional-nutrition.netlify.app/",
    },
  ];

  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">
            Portfolio
          </h2>
          <p className="text-xl text-slate-600">
            Examples of specialized psychology and therapy web solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden border-slate-200 rounded-2xl hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="relative overflow-hidden aspect-video">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              <div className="p-6">
                <h3 className="text-xl text-slate-900 mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-teal-50 text-teal-700 text-sm rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="border-teal-200 text-teal-700 hover:bg-teal-50 rounded-full group/btn"
                  onClick={() => window.open(project.link, "_blank")}
                >
                  View Live Demo
                  <ExternalLink className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
