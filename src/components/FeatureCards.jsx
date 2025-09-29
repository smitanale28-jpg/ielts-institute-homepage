const features = [
  {
    title: "Speaking Practice",
    description: "Practice with tutors and AI.",
    icon: "🗣️",
  },
  { title: "Mock Tests", description: "Real exam-style practice.", icon: "📝" },
  {
    title: "AI Band Score",
    description: "Instant scoring/feedback.",
    icon: "🤖",
  },
  {
    title: "Flexible Schedule",
    description: "Learn at your pace.",
    icon: "⏰",
  },
];

export default function FeatureCards() {
  return (
    <section id="features" className="px-8 py-12">
      <h2 className="text-2xl font-bold text-center text-blue-800 mb-8">
        Our Features
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <div
            key={i}
            className="bg-white p-6 flex flex-col items-center rounded-xl shadow hover:shadow-xl transition"
          >
            <div className="text-4xl mb-3">{feature.icon}</div>
            <h3 className="text-lg font-bold mb-2 text-blue-700">
              {feature.title}
            </h3>
            <p className="text-gray-600 text-center">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
