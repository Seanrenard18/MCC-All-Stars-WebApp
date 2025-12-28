// import "../styles/globals.css";
// import Navbar from "../components/Navbar";
// import { supabase } from "../lib/supabaseClient";
// import { useEffect, useState } from "react";

import "../styles/globals.css";
import Navbar from "../components/Navbar";
import { AuthProvider } from "../components/AuthProvider";

function MyApp({ Component, pageProps }) {
  return (
    <AuthProvider>
      <div className="min-h-screen font-inter bg-app text-textMain">
        <header className="bg-app-navbar">
          <div className="container">
            <Navbar />
          </div>
        </header>

        <main className="container mt-6">
          <Component {...pageProps} />
        </main>
      </div>
    </AuthProvider>
  );
}

// Minimal global app wrapper. For a production app you'd add a proper Auth provider and error boundaries.
//
// function MyApp({ Component, pageProps }) {
//   const [session, setSession] = useState(null);

//   useEffect(() => {
//     const { data: authListener } = supabase.auth.onAuthStateChange(
//       (_event, session) => {
//         setSession(session);
//       }
//     );

//     return () => {
//       authListener?.subscription?.unsubscribe();
//     };
//   }, []);

//   return (
//     <>
//       <Component {...pageProps} session={session} />
//     </>
//   );
// }

export default MyApp;
