import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Login() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <Navbar />

      <section className="mx-auto flex max-w-5xl items-center justify-center px-6 py-16">
        <div className="grid w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg md:grid-cols-2">

          {/* Left Side */}
          <div className="flex flex-col justify-center bg-indigo-600 p-10 text-white md:p-14">
            <h1 className="text-3xl font-bold">
              Welcome to PostureCoach .
            </h1>

            <p className="mt-5 leading-7 text-indigo-100">
              Take a moment to reset your focus and build healthier
              screen habits with simple daily routines.
            </p>

            <div className="mt-10 text-5xl">🌿</div>

            <p className="mt-5 text-sm text-indigo-100">
              Take a break. Reset your focus.
            </p>
          </div>

          {/* Right Side */}
          <div className="p-10 md:p-14">
            <h2 className="text-2xl font-bold">Login</h2>

            <p className="mt-2 text-sm text-slate-500">
              Welcome back! Enter your details below.
            </p>

            <form className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="button"
                className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                Login
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-slate-400">
              Login interface demonstration. Authentication is not connected yet.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
