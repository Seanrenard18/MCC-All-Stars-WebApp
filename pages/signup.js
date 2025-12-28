
import { useState } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../components/AuthProvider";

export default function Signup() {
  const { signUp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [jersey, setJersey] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!jersey) return setError("Players need a jersey number");
    try {
      await signUp({
        email,
        password,
        full_name: fullName,
        role: "player",
        jersey_number: parseInt(jersey, 10),
      });
      alert(
        "Sign-up successful. Check your email if verification is required. You can sign in after confirming."
      );
      router.push("/login");
    } catch (err) {
      setError(err.message || "Sign-up error");
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-2">Create an account</h2>
        {error && <div className="text-red-600">{error}</div>}
        <form onSubmit={submit} className="space-y-3">
          <input
            className="w-full p-2 border rounded"
            placeholder="Full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
          <input
            className="w-full p-2 border rounded"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            className="w-full p-2 border rounded"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            className="w-full p-2 border rounded"
            type="number"
            placeholder="Jersey number"
            value={jersey}
            onChange={(e) => setJersey(e.target.value)}
          />
          <div className="text-xs text-textMuted">
            Note: All sign-ups are created as players. Coach/Admin roles are
            assigned by an administrator.
          </div>

          <div className="flex gap-2">
            <button className="px-4 py-2 bg-sky-500 text-white rounded">
              Create account
            </button>
            <button
              onClick={() => router.push("/login")}
              type="button"
              className="px-4 py-2 border rounded"
            >
              Back to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
