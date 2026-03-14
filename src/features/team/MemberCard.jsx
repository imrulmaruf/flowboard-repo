export default function MemberCard({ member, onClick }) {
  const tasks = member?.tasks || [];

  const activeTasks = tasks.filter(
    (t) => t.status !== "Done" && t.status !== "done"
  ).length;

  return (
    <div
      onClick={() => onClick(member)}
      className="bg-white p-4 rounded-xl shadow cursor-pointer hover:shadow-lg transition"
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={member.avatar}
            alt={member.name}
            className="w-12 h-12 rounded-full"
          />

          <span
            className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
              member.online ? "bg-green-500" : "bg-gray-400"
            }`}
          />
        </div>

        <div>
          <h3 className="font-semibold">{member.name}</h3>
          <p className="text-sm text-gray-500">{member.role}</p>
        </div>
      </div>

      <p className="text-sm mt-3">
        Active Tasks: <span className="font-medium">{activeTasks}</span>
      </p>
    </div>
  );
}