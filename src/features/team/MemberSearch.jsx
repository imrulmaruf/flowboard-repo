export default function MemberSearch({
  search,
  setSearch,
  role,
  setRole,
  status,
  setStatus
}) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search member..."
        className="border p-2 rounded w-full sm:w-60"
      />

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="all">All Roles</option>
        <option value="Designer">Designer</option>
        <option value="Developer">Developer</option>
        <option value="QA">QA</option>
      </select>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="all">All Status</option>
        <option value="online">Online</option>
        <option value="offline">Offline</option>
      </select>

    </div>
  );
}