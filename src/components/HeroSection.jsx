export default function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 py-16 bg-blue-50">
      <div className="flex-1">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-blue-800">
          Achieve Your Dream IELTS Band
        </h1>
        <p className="text-gray-700 mb-6">
          Expert guidance, unlimited practice, and AI-powered feedback to help
          you succeed.
        </p>
        <button className="px-6 py-2 bg-blue-700 text-white rounded shadow hover:bg-blue-800 transition">
          Get Started
        </button>
      </div>
      <img
        src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=500&q=80"
        alt="IELTS Institute Banner"
        className="max-w-sm rounded-lg shadow-lg mt-8 md:mt-0"
      />
    </section>
  );
}
