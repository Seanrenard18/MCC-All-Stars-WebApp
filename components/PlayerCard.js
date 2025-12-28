export default function PlayerCard({ player }) {
  const hasPhoto = !!player.photo;
  return (
    <div className="card flex items-center gap-4">
      {hasPhoto ? (
        <img
          src={player.photo}
          alt={player.name}
          width={72}
          height={72}
          className="rounded-full"
        />
      ) : (
        <div className="w-16 h-16 rounded-full bg-primary text-black flex items-center justify-center font-extrabold text-lg">
          #{player.jersey || "-"}
        </div>
      )}

      <div>
        <div className="font-semibold">{player.name}</div>
        <div className="text-sm text-gray-500">
          #{player.jersey || "—"} • {player.position}
        </div>
        <div className="text-xs text-gray-600 mt-2">
          Matches: {player.stats?.matches || 0} • Goals:{" "}
          {player.stats?.goals || 0}
        </div>
      </div>
    </div>
  );
}
