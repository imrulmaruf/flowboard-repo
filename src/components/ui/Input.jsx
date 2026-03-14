export default function Input({ label, ...props }) {
  return (
    <div className="flex flex-col mb-3">
      {label && <label className="mb-1 font-medium">{label}</label>}
      <input
        className="border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
        {...props}
      />
    </div>
  );
}