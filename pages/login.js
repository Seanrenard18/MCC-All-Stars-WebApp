import { useState } from "react";
import { useRouter } from "next/router";
import { useAuth } from "../components/AuthProvider";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { signIn } = useAuth();

  const signInHandler = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await signIn({ email, password });
      router.push("/dashboard");
    } catch (err) {
      setError(err.message || "Sign-in failed");
    }
  };

  const signUpQuick = async (e) => {
    e.preventDefault();
    router.push("/signup");
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card p-6">
        <h2 className="text-xl font-semibold mb-2">Sign in to MCC All Stars</h2>
        {error && <div className="text-red-600">{error}</div>}
        <form onSubmit={signInHandler} className="space-y-3">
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
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-sky-500 text-white rounded">
              Sign in
            </button>
            <button
              onClick={signUpQuick}
              className="px-4 py-2 border rounded"
              type="button"
            >
              Create account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
