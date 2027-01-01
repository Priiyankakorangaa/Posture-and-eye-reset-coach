
export default function Hero() {
  return (
    <>
      <span className="mb-6 rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
        A healthier way to work and study
      </span>

      <h2 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
        Take a break.
        <span className="text-indigo-600"> Reset your focus.</span>
      </h2>

      <p className="mt-6 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
        Build healthier screen habits with simple eye-care reminders,
        posture checks and mindful breaks throughout your day.
      </p>

      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <a
          href="/login"
          className="rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
        >
          Get Started →
        </a>

        <a
          href="#features"
          className="rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold hover:bg-slate-50"
        >
          Explore Features
        </a>
      </div>
    </>
  );
}
