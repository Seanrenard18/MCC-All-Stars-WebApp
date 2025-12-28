import Card from "../components/Card";
import Link from "next/link";

import BackButton from "../components/BackButton";

export default function About() {
  return (
    <div className="space-y-6">
      <section className="mb-2 flex items-center justify-between">
        <Card className="p-6 w-full">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-extrabold text-textMain">
                About MCC All Stars
              </h1>
              <p className="mt-3 text-sm text-textMuted">
                MCC All Stars is a community football club focused on player
                development, sportsmanship and competitive results. We blend
                coaching, analytics and club culture to help players reach their
                potential.
              </p>
            </div>
            <div className="ml-4">
              <BackButton />
            </div>
          </div>
        </Card>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-4">
          <h3 className="font-semibold text-textMain">Year Founded</h3>
          <p className="mt-2 text-sm text-textMuted">Founded: 20XX</p>
        </Card>

        <Card className="p-4">
          <h3 className="font-semibold text-textMain">
            Club Rules & Discipline
          </h3>
          <ul className="mt-2 list-disc list-inside text-sm text-textMuted space-y-2">
            <li>Respect coaches, teammates and officials.</li>
            <li>Arrive on time for training and matches.</li>
            <li>Wear appropriate kit and maintain a positive attitude.</li>
            <li>Follow the club's code of conduct for discipline matters.</li>
          </ul>
        </Card>

        <Card className="p-4 md:col-span-2">
          <h3 className="font-semibold text-textMain">New Player Onboarding</h3>
          <p className="mt-2 text-sm text-textMuted">
            New players go through a short training period to assess fitness,
            team fit and readiness for selection. Eligibility rules and match
            selection are handled by the coaching team. For queries, contact a
            coach or visit our matches page.
          </p>
          <div className="mt-4">
            <Link
              href="/matches"
              className="inline-flex items-center gap-2 bg-primary text-black px-3 py-2 rounded-md font-semibold"
            >
              View Matches
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
