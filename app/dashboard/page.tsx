
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 py-12">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-sm font-medium text-indigo-600">
            YOUR PERSONAL SPACE
          </p>
          <h1 className="mt-2 text-3xl font-bold">
            Welcome to your Dashboard!
          </h1>
          <p className="mt-2 text-slate-500">
            Keep track of your focus sessions and screen habits.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid gap-5 md:grid-cols-3">
          <Card
            icon="⏱️"
            title="Focus Sessions"
            description="0 sessions completed today"
          />

          <Card
            icon="👀"
            title="Eye Breaks"
            description="0 eye breaks taken today"
          />

          <Card
            icon="🪑"
            title="Posture Checks"
            description="Remember to review your posture"
          />
        </div>

        {/* Focus Timer */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h2 className="text-xl font-bold">Focus Timer</h2>

          <p className="mt-3 text-5xl font-bold text-indigo-600">
            25:00
          </p>

          <p className="mt-3 text-sm text-slate-500">
            Stay focused and remember to take regular breaks.
          </p>

          <button className="mt-6 rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white hover:bg-indigo-700">
            Start Focus
          </button>
        </div>

        {/* Upcoming Breaks */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="text-xl font-bold">Upcoming Breaks</h2>

          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-indigo-50 p-4">
              <div>
                <h3 className="font-semibold">Eye Rest</h3>
                <p className="text-sm text-slate-500">
                  Follow the 20-20-20 reminder.
                </p>
              </div>
              <span className="text-2xl">👀</span>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-indigo-50 p-4">
              <div>
                <h3 className="font-semibold">Movement Break</h3>
                <p className="text-sm text-slate-500">
                  Take a short movement break.
                </p>
              </div>
              <span className="text-2xl">🚶</span>
            </div>
          </div>
        </div>

      </section>

      <Footer />
    </main>
  );
}
