import RoleGuard from "../../components/RoleGuard";

export default function CoachDashboard() {
  return (
    <RoleGuard roles={["coach"]}>
      <div>
        <h2 className="text-xl font-semibold mb-4">Coach Dashboard</h2>
        <p className="text-gray-600">
          Manage matches, update player performance and view attendance & dues.
        </p>
      </div>
    </RoleGuard>
  );
}
