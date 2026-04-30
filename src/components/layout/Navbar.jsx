import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm border-b" dir="rtl">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-blue-600">
          CV Builder
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-gray-700 font-medium">
          <Link to="/" className="hover:text-blue-600">الرئيسية</Link>
          <Link to="/dashboard" className="hover:text-blue-600">لوحة التحكم</Link>
          <Link to="/login" className="text-blue-600">دخول</Link>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-700"
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 text-gray-700 bg-white border-t border-gray-100 py-3">
          <Link to="/" onClick={() => setOpen(false)}>الرئيسية</Link>
          <Link to="/dashboard" onClick={() => setOpen(false)}>لوحة التحكم</Link>
          <Link to="/login" onClick={() => setOpen(false)}>دخول</Link>
        </div>
      )}
    </nav>
  );
}
