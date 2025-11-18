import { X } from "lucide-react";

interface ServiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ServiceModal({ isOpen, onClose }: ServiceModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="
          bg-white rounded-2xl max-w-3xl w-full p-8 relative shadow-2xl
          text-slate-700 max-h-[80vh] overflow-y-auto
        "
        onClick={(e) => e.stopPropagation()} // să nu se închidă când dai click înăuntru
      >
        {/* Buton X */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition"
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-3xl font-semibold text-slate-900 mb-6">
          About Our Custom Applications
        </h2>

        <div className="space-y-4 text-lg leading-relaxed text-slate-700">
          <p>
            We build <strong>specialized web applications</strong> designed
            specifically for mental health professionals. Unlike generic website
            templates, our solutions are based on{" "}
            <strong>therapeutic models</strong>, real clinical workflows, and
            the way psychologists actually work with clients.
          </p>

          <p>
            Each platform is fully customized for your therapeutic style and may
            include:
          </p>

          <h3 className="text-xl font-semibold text-slate-900 mt-4">
            Psychological Tools
          </h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Emotion journals</li>
            <li>Thought records (CBT)</li>
            <li>Cognitive distortion explorers</li>
            <li>Behavioral activation planners</li>
            <li>Dream interpretation archives (Psychoanalysis)</li>
            <li>Child-friendly emotion games</li>
            <li>Parent resources &amp; psychoeducation modules</li>
          </ul>

          <h3 className="text-xl font-semibold text-slate-900 mt-4">
            Nutrition &amp; Psycho-Nutritional Tools
          </h3>
          <ul className="list-disc pl-6 space-y-1">
            <li>Daily food journals</li>
            <li>Emotional eating trackers</li>
            <li>Hunger/satiety scales</li>
            <li>Food–emotion correlations</li>
            <li>Mindful eating exercises</li>
          </ul>

          <h3 className="text-xl font-semibold text-slate-900 mt-4">
            Websites for Every Specialty
          </h3>
          <p>
            CBT, Psychoanalysis, Child &amp; Teen Therapy, Family Therapy,
            Couple Therapy, Psychonutrition, Integrative Psychotherapy — all
            adapted to your clinical approach.
          </p>

          <p>
            We translate <strong>your clinical method</strong> into a clear,
            modern, interactive digital experience that clients actually
            understand and use.
          </p>
        </div>
      </div>
    </div>
  );
}
