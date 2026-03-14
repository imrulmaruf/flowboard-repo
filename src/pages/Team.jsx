import { useState } from "react";
import MemberCard from "../features/team/MemberCard";
import MemberDrawer from "../features/team/MemberDrawer";
import MemberSearch from "../features/team/MemberSearch";


const members = [
  {
    id: 1,
    name: "Alice Johnson",
    role: "Designer",
    online: true,
    avatar: "https://i.pravatar.cc/100?img=1",
    tasks: [
      { id: 1, title: "Homepage UI", status: "Done" },
      { id: 2, title: "Landing page", status: "In Progress" },
    ],
  },
  {
    id: 2,
    name: "Bob Smith",
    role: "Developer",
    online: false,
    avatar: "https://i.pravatar.cc/100?img=2",
    tasks: [
      { id: 3, title: "API setup", status: "Review" },
      { id: 4, title: "Auth system", status: "To Do" },
      { id: 5, title: "Database optimization", status: "In Progress" },
    ],
  },
  {
    id: 3,
    name: "Charlie Brown",
    role: "QA",
    online: true,
    avatar: "https://i.pravatar.cc/100?img=3",
    tasks: [
      { id: 6, title: "Testing login", status: "Done" },
      { id: 7, title: "Payment tests", status: "Review" },
    ],
  },
  {
    id: 4,
    name: "Diana Prince",
    role: "Developer",
    online: true,
    avatar: "https://i.pravatar.cc/100?img=4",
    tasks: [
      { id: 8, title: "Frontend optimization", status: "In Progress" },
      { id: 9, title: "Component library", status: "To Do" },
    ],
  },
  {
    id: 5,
    name: "Ethan Hunt",
    role: "Designer",
    online: false,
    avatar: "https://i.pravatar.cc/100?img=5",
    tasks: [
      { id: 10, title: "Mobile UI revamp", status: "To Do" },
      { id: 11, title: "Landing page graphics", status: "Done" },
    ],
  },
  {
    id: 6,
    name: "Fiona Gallagher",
    role: "QA",
    online: true,
    avatar: "https://i.pravatar.cc/100?img=6",
    tasks: [
      { id: 12, title: "Regression tests", status: "In Progress" },
      { id: 13, title: "Bug reporting", status: "To Do" },
    ],
  },
  {
    id: 7,
    name: "George Lucas",
    role: "Developer",
    online: false,
    avatar: "https://i.pravatar.cc/100?img=7",
    tasks: [
      { id: 14, title: "Backend API", status: "In Progress" },
      { id: 15, title: "Auth module", status: "Review" },
    ],
  },
  {
    id: 8,
    name: "Hannah Montana",
    role: "Designer",
    online: true,
    avatar: "https://i.pravatar.cc/100?img=8",
    tasks: [
      { id: 16, title: "Logo redesign", status: "Done" },
      { id: 17, title: "Brand colors update", status: "To Do" },
    ],
  },
];

export default function Team() {
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("All");
  const [status, setStatus] = useState("All");

 
  const filtered = members.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase());

    const matchRole = role === "All" || m.role === role;

    const matchStatus =
      status === "All" ||
      (status === "Online" && m.online) ||
      (status === "Offline" && !m.online);

    return matchSearch && matchRole && matchStatus;
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Team Members</h1>

      <MemberSearch
        search={search}
        setSearch={setSearch}
        role={role}
        setRole={setRole}
        status={status}
        setStatus={setStatus}
      />

    
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {filtered.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            onClick={() => setSelected(member)}
          />
        ))}
      </div>

   
      <MemberDrawer
        member={selected}
        open={!!selected}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}