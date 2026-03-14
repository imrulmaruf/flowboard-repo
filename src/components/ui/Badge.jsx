export default function Badge({ text, color = "accent" }) {
  const colors = {
    accent: "bg-blue-600 text-white",
    primary: "bg-indigo-500 text-white",
    secondary: "bg-gray-500 text-white",
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-semibold ${colors[color]}`}>
      {text}
    </span>
  );
}