import RoleGuard from "../../components/RoleGuard";
import PlayerList from "../../components/PlayerList";

export default function PlayersPage() {
  return (
    <RoleGuard roles={["admin", "coach"]}>
      <div>
        <h2 className="text-xl font-semibold mb-4">Players Management</h2>
        <p className="text-gray-600 mb-4">
          Add, edit, and remove players. Players can view their own profile from
          the Player dashboard.
        </p>
        <PlayerList />
      </div>
    </RoleGuard>
  );
}
