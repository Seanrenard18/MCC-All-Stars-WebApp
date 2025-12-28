import RoleGuard from "../../components/RoleGuard";
import TournamentList from "../../components/TournamentList";

export default function TournamentsPage() {
  return (
    <RoleGuard roles={["admin", "coach"]}>
      <div>
        <h2 className="text-xl font-semibold mb-4">Tournaments</h2>
        <p className="text-gray-600 mb-4">
          Manage tournaments and view matches grouped by tournament.
        </p>
        <TournamentList />
      </div>
    </RoleGuard>
  );
}
