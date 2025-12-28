import Link from "next/link";
import Card from "../../components/Card";

export default function Dashboard() {
  return (
    <div>
      <h2 className="text-2xl font-extrabold mb-4 text-textMain">Dashboard</h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link href="/dashboard/admin" className="block">
          <Card className="p-4">
            <div className="font-extrabold text-textMain">Admin dashboard</div>
            <div className="text-sm text-textMuted">Role: admin</div>
          </Card>
        </Link>

        <Link href="/dashboard/coach" className="block">
          <Card className="p-4">
            <div className="font-extrabold text-textMain">Coach dashboard</div>
            <div className="text-sm text-textMuted">Role: coach</div>
          </Card>
        </Link>

        <Link href="/dashboard/player" className="block">
          <Card className="p-4">
            <div className="font-extrabold text-textMain">Player dashboard</div>
            <div className="text-sm text-textMuted">Role: player</div>
          </Card>
        </Link>
      </div>

      <p className="mt-4 text-sm text-textMuted">
        Dashboards are simplified here — integrate role guards as needed.
      </p>
    </div>
  );
}
