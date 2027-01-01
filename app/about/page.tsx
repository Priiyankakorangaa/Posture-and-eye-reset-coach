
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

export default function About() {
  return (
    <main className="min-h-screen bg-[#f7f8fc] text-slate-800">
      <Navbar />

      <section className="mx-auto max-w-5xl px-6 py-20 text-center">
        <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm text-indigo-700">
          About PostureCoach 
        </span>

        <h1 className="mt-8 text-4xl font-bold md:text-5xl">
          Small breaks. Better screen habits.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl leading-7 text-slate-500">
          PostureCoach  is designed to help students, developers and remote
          workers build healthier screen routines through focus sessions,
          eye-care reminders, posture checklists and regular breaks.
        </p>

        <div className="mt-16 grid gap-6 text-left md:grid-cols-3">
          <Card
            icon="👀"
            title="Eye Care"
            description="Simple reminders to take regular screen breaks."
          />

          <Card
            icon="🪑"
            title="Better Posture"
            description="Helpful ergonomic checklists for your workspace."
          />

          <Card
            icon="⏱️"
            title="Focus Time"
            description="Organise focus sessions and mindful breaks."
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
