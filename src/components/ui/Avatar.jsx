export default function Avatar({ src, size = 8 }) {
  return (
    <img
      src={src}
      className={`rounded-full w-${size} h-${size}`}
      alt="avatar"
    />
  );
}