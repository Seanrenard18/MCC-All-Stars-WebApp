import Link from "next/link";
import Image from "next/image";
import Card from "../components/Card";
import Carousel from "../components/Carousel";

export default function Home() {
  const demoSlides = [
    {
      type: "upcoming",
      league: "League Cup - Semi Final",
      teamA: "MCC All Stars",
      teamB: "Rivertown FC",
      date: "Jan 10, 2026",
      time: "18:30",
      venue: "Town Arena",
    },
    {
      type: "result",
      competition: "Friendly",
      teamA: "MCC All Stars",
      scoreA: 3,
      scoreB: 2,
      teamB: "Eastside United",
      date: "Dec 20, 2025",
      summary: "A late winner in stoppage time secured a dramatic comeback.",
    },
    {
      type: "announcement",
      title: "Winter Training Schedule",
      date: "Dec 22, 2025",
      body: "Training resumes Mon/Wed/Fri at 7pm. All players please confirm availability with coaches.",
    },
  ];

  return (
    <div>
      {/* Carousel: Club updates & match highlights (Prominent and at top) */}
      <section className="mb-6 px-2">
        <h2 className="sr-only">Club updates</h2>
        <Carousel slides={demoSlides} autoRotateMs={4500} />
      </section>

      <section className="mb-6">
        <Card className="p-6 text-center">
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-textMain">
              MCC All Stars
            </h1>
            <p className="mt-2 text-textMuted max-w-xl mx-auto">
              Premium sports analytics for clubs and coaches — fast insights,
              clear actions.
            </p>

            <div className="mt-5">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 bg-primary text-black px-4 py-2 rounded-md font-semibold hover:shadow-glow-md"
              >
                Get started
              </Link>
            </div>
          </div>
        </Card>
      </section>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="p-4">
          <h3 className="font-extrabold text-textMain">Player Management</h3>
          <p className="text-sm text-textMuted">
            Profiles, attendance, dues and stats tracking.
          </p>
        </Card>

        <Card className="p-4">
          <h3 className="font-extrabold text-textMain">
            Matches & Tournaments
          </h3>
          <p className="text-sm text-textMuted">
            Record matches, results and player performances.
          </p>
        </Card>

        <Card className="p-4">
          <h3 className="font-extrabold text-textMain">
            Admin & Coach Dashboards
          </h3>
          <p className="text-sm text-textMuted">
            Role-based access to manage the squad and reports.
          </p>
        </Card>
      </div>
    </div>
  );
}
