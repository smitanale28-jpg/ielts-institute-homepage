const testimonials = [
  {
    name: "Anna",
    quote: "I scored Band 8! The mock tests were spot on.",
    avatar: "🙍‍♀️",
  },
  {
    name: "Samir",
    quote: "AI feedback helped me improve every week.",
    avatar: "🙍‍♂️",
  },
  {
    name: "Li",
    quote: "Flexible timing fit my work schedule. Loved speaking practice!",
    avatar: "🙎",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="px-8 py-12 bg-gray-100">
      <h2 className="text-2xl font-bold text-center text-blue-800 mb-8">
        Student Testimonials
      </h2>
      <div className="flex flex-col md:flex-row justify-center gap-8">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white rounded-xl p-6 w-full md:w-80 shadow"
          >
            <div className="text-4xl mb-2 text-center">{t.avatar}</div>
            <blockquote className="italic text-gray-700 mb-2">
              "{t.quote}"
            </blockquote>
            <div className="mt-2 text-right text-blue-700 font-semibold">
              - {t.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
