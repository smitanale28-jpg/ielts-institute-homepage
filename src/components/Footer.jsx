export default function Footer() {
  return (
    <footer
      id="contact"
      className="mt-auto bg-blue-700 text-white px-8 py-6 flex flex-col md:flex-row items-center justify-between"
    >
      <div>&copy; 2025 IELTS Mastery. All rights reserved.</div>
      <div>
        <a href="mailto:info@ieltsmastery.com" className="underline">
          info@ieltsmastery.com
        </a>
      </div>
      <div>
        <a href="#features" className="text-white hover:underline mx-2">
          Features
        </a>
        <a href="#testimonials" className="text-white hover:underline mx-2">
          Testimonials
        </a>
      </div>
    </footer>
  );
}
