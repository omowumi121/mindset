export default function Button({ children, disabled, type = "button" }) {
  return (
    <button
      type={type}
      disabled={disabled}
      className="
        w-full py-2 rounded-md
        text-white bg-violet-600
        hover:bg-violet-500
        active:bg-violet-700
        disabled:opacity-50
        disabled:cursor-not-allowed
      "
    >
      {children}
    </button>
  );
}
