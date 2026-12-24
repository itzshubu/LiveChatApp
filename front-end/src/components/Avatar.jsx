const colors = ["#1d4ed8", "#0f766e", "#a8450a", "#be185d", "#6d28d9", "#15703a"];

// Initials on a colour that stays the same for each user.
const Avatar = ({ user, online }) => {
  const name = user?.fullname?.trim() || "?";
  const words = name.split(/\s+/);
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : ""]
    .map((word) => Array.from(word)[0] || "")
    .join("")
    .toUpperCase();
  const key = Array.from(String(user?._id || name));
  const color = colors[key.reduce((sum, char) => sum + char.charCodeAt(0), 0) % colors.length];

  return (
    <div className="relative flex-none" aria-hidden="true">
      <div
        className="grid h-11 w-11 place-items-center rounded-full font-semibold text-white"
        style={{ backgroundColor: color }}
      >
        {initials}
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-success ring-2 ring-base-100" />
      )}
    </div>
  );
};

export default Avatar;
