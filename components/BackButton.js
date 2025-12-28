import { useRouter } from "next/router";

export default function BackButton({ children = "Back" }) {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border bg-transparent text-sm hover:bg-white/5"
    >
      ← {children}
    </button>
  );
}
