import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        id="about"
        className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 text-center"
      >
        <Hero />

        {/* Feature Preview */}
        <div className="mt-20 grid w-full max-w-4xl gap-5 text-left md:grid-cols-3">

          <Card
            icon="👀"
            title="Eye Care"
            description="Follow simple eye-reset reminders during screen time."
          />

          <Card
            icon="🪑"
            title="Posture Check"
            description="Use quick ergonomic checklists to review your workspace."
          />

          <Card
            icon="⏱️"
            title="Focus & Breaks"
            description="Organise focus sessions and plan regular breaks."
          />

        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-slate-200 bg-white px-6 py-16 text-center"
      >
        <h2 className="text-3xl font-bold">
          Make every screen session better.
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Small reminders and simple routines to support your everyday work habits.
        </p>
      </section>

      <Footer />

    </main>
  );
}
