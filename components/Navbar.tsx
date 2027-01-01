
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-2xl font-bold text-indigo-700"
        >
          PostureCoach
        </Link>

        <div className="flex items-center gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-indigo-600">
            Home
          </Link>

          <Link href="/about" className="hover:text-indigo-600">
            About
          </Link>

          <Link href="/dashboard" className="hover:text-indigo-600">
            Dashboard
          </Link>

          <Link
            href="/login"
            className="rounded-lg bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}
