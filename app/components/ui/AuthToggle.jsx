export default function AuthToggle({ isSignUp, setIsSignUp }) {
  return (
    <div className="flex mb-4 bg-gray-100 rounded-lg p-1">
      <button
        type="button"
        onClick={() => setIsSignUp(false)}
        className={`w-1/2 py-2 text-sm rounded-md ${
          !isSignUp ? "bg-white shadow" : "text-gray-500"
        }`}
      >
        Sign in
      </button>

      <button
        type="button"
        onClick={() => setIsSignUp(true)}
        className={`w-1/2 py-2 text-sm rounded-md ${
          isSignUp ? "bg-white shadow" : "text-gray-500"
        }`}
      >
        Sign up
      </button>
    </div>
  );
}
