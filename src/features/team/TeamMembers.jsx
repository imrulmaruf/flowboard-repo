import { useState } from "react";
import MemberCard from "./MemberCard";
import MemberDrawer from "./MemberDrawer";
import MemberSearch from "./MemberSearch";

export default function TeamMembers({ members }) {
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");
  const [status, setStatus] = useState("all");

  const [selected, setSelected] = useState(null);
  const [open, setOpen] = useState(false);

  const openDrawer = (member) => {
    setSelected(member);
    setOpen(true);
  };

  const closeDrawer = () => {
    setOpen(false);
    setSelected(null);
  };

  const filtered = members.filter((m) => {
    const matchSearch = m.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchRole = role === "all" || m.role === role;

    const matchStatus =
      status === "all" ||
      (status === "online" && m.online) ||
      (status === "offline" && !m.online);

    return matchSearch && matchRole && matchStatus;
  });

  return (
    <div className="p-6">

      <MemberSearch
        search={search}
        setSearch={setSearch}
        role={role}
        setRole={setRole}
        status={status}
        setStatus={setStatus}
      />

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            onClick={openDrawer}
          />
        ))}
      </div>

      <MemberDrawer
        member={selected}
        open={open}
        onClose={closeDrawer}
      />
    </div>
  );
}