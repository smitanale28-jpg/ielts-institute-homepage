export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-md">
      <div className="text-2xl font-bold text-blue-800">IELTS Mastery</div>
      <ul className="hidden md:flex gap-8 text-gray-600">
        <li>
          <a href="#features" className="hover:text-blue-600">
            Features
          </a>
        </li>
        <li>
          <a href="#testimonials" className="hover:text-blue-600">
            Testimonials
          </a>
        </li>
        <li>
          <a href="#contact" className="hover:text-blue-600">
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
