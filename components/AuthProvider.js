import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/router";
import { supabase } from "../lib/supabaseClient";

const AuthContext = createContext({
  user: null,
  profile: null,
  loading: true,
  signIn: async () => {},
  signUp: async () => {},
  signOut: async () => {},
  refreshProfile: async () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!mounted) return;
      setUser(session?.user ?? null);

      if (session?.user) {
        await loadProfile(session.user.id);
      }

      setLoading(false);

      const { data: listener } = supabase.auth.onAuthStateChange(
        async (_event, session) => {
          setUser(session?.user ?? null);
          if (session?.user) {
            await loadProfile(session.user.id);
          } else {
            setProfile(null);
          }
        }
      );

      return () => {
        mounted = false;
        listener?.subscription?.unsubscribe();
      };
    };

    init();
  }, []);

  const loadProfile = async (id) => {
    if (!id) return;
    const { data, error } = await supabase
      .from("profiles")
      .select("id, full_name, role, jersey_number")
      .eq("id", id)
      .single();
    if (error) {
      console.warn("Could not load profile", error.message);
      setProfile(null);
      return;
    }
    setProfile(data);
  };

  const signIn = async ({ email, password }) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  };

  const signUp = async ({
    email,
    password,
    full_name,
    role,
    jersey_number,
  }) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;

    const userId = data.user?.id;
    // If userId available immediately, insert profile.
    if (userId) {
      // jersey_number required for players
      const profilePayload = {
        id: userId,
        full_name: full_name ?? null,
        role: role ?? "player",
        jersey_number: role === "player" ? jersey_number ?? null : null,
      };
      const { error: upsertError } = await supabase
        .from("profiles")
        .upsert(profilePayload);
      if (upsertError)
        console.warn("Could not create profile", upsertError.message);
    }

    return data;
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    // Clear local session/profile state
    setUser(null);
    setProfile(null);
    // Redirect to login using replace so back navigation doesn't re-open protected pages
    router.replace("/login");
  };

  const refreshProfile = async () => {
    if (!user?.id) return;
    await loadProfile(user.id);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        signIn,
        signUp,
        signOut,
        refreshProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
