
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FeaturePage from "./pages/FeaturePage";
import StudentProfile from "./pages/StudentProfile";
import Login from "./pages/Login";
import Signup from "./pages/Signup.jsx";
import { supabase } from "./supabase";
import "./Auth.css";

export const modules = [
  { id: "home", title: "Dashboard", subtitle: "Your research overview" },
  { id: "profile", title: "Student Profile", subtitle: "Your academic identity" },
  { id: "interests", title: "Research Interests", subtitle: "Manage your research interests" },
  { id: "discovery", title: "Research Discovery", subtitle: "Discover your research direction" },
  { id: "interdisciplinary", title: "Interdisciplinary Explorer", subtitle: "Connect different disciplines" },
  { id: "papers", title: "Research Explorer", subtitle: "Explore papers and research gaps" },
  { id: "professors", title: "Professor Discovery", subtitle: "Find researchers and laboratories" },
  { id: "saved-researchers", title: "Saved Researchers", subtitle: "Your personal researcher shortlist" },
  { id: "compatibility", title: "Research Compatibility", subtitle: "Understand your research fit" },
  { id: "outreach", title: "Outreach Copilot", subtitle: "Connect with academic mentors" },
  { id: "tracker", title: "Application Tracker", subtitle: "Manage your research journey" },
];

export default function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authView, setAuthView] = useState("login");

  // Additional guest mode state. Existing authentication is retained.
  const [isGuest, setIsGuest] = useState(false);

  const [activePage, setActivePage] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let mounted = true;

    async function loadSession() {
      const { data, error } = await supabase.auth.getSession();

      if (!mounted) return;

      if (error) {
        console.error("Unable to restore session:", error.message);
      }

      setSession(data?.session ?? null);
      setAuthLoading(false);
    }

    loadSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      if (mounted) {
        setSession(newSession);
        if (newSession) {
          setIsGuest(false);
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session?.user) return;

    let cancelled = false;

    async function ensureStudentProfile() {
      const user = session.user;

      const { data: existingProfile, error: fetchError } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", user.id)
        .maybeSingle();

      if (cancelled) return;

      if (fetchError) {
        console.error("Could not check student profile:", fetchError.message);
        return;
      }

      if (existingProfile) return;

      const metadata = user.user_metadata || {};

      const { error: insertError } = await supabase
        .from("profiles")
        .insert({
          id: user.id,
          full_name: metadata.full_name || "",
          university: metadata.university || "",
          degree: metadata.degree || "",
          department: metadata.department || "",
          academic_year: metadata.academic_year || "",
        });

      if (insertError) {
        console.error("Could not create student profile:", insertError.message);
      }
    }

    ensureStudentProfile();

    return () => {
      cancelled = true;
    };
  }, [session?.user?.id]);

  async function handleLogout() {
    // Guest logout does not sign out a real Supabase account.
    if (isGuest) {
      setIsGuest(false);
      setActivePage("home");
      setSearch("");
      setAuthView("login");
      return;
    }

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout failed:", error.message);
    } else {
      setActivePage("home");
      setSearch("");
      setAuthView("login");
    }
  }

  // Additional entry point for judges and visitors.
  function handleGuestLogin() {
    setIsGuest(true);
    setActivePage("home");
    setSearch("");
  }

  const currentModule =
    modules.find((item) => item.id === activePage) || modules[0];

  const navigate = (id) => {
    setActivePage(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (authLoading) {
    return (
      <div className="auth-page">
        <div className="auth-heading">
          <h1>Researchoir</h1>
          <p>Loading your research workspace...</p>
        </div>
      </div>
    );
  }

  // Existing login and signup screens remain in place.
  // Guest mode is an additional way to enter the application.
  if (!session && !isGuest) {
    return authView === "signup" ? (
      <Signup onSwitch={() => setAuthView("login")} />
    ) : (
      <Login
        onSwitch={() => setAuthView("signup")}
        onGuestLogin={handleGuestLogin}
      />
    );
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        navigate={navigate}
        mobileOpen={mobileOpen}
        closeMobile={() => setMobileOpen(false)}
      />

      <div className="main-layout">
        <Navbar
          title={currentModule.title}
          search={search}
          setSearch={setSearch}
          onMenu={() => setMobileOpen(!mobileOpen)}
          onLogout={handleLogout}
          userEmail={isGuest ? "Guest Mode" : session?.user?.email}
        />

        <main className="page-content">
          {activePage === "home" ? (
            <Home navigate={navigate} />
          ) : activePage === "profile" && isGuest ? (
            <div className="guest-notice">
              <h2>Student Profile</h2>
              <p>
                You are exploring Researchoir as a guest. Sign in or create
                an account to create and save your personal student profile.
              </p>
            </div>
          ) : activePage === "profile" ? (
            <StudentProfile
  userId={session?.user?.id || null}
  isGuest={isGuest}
/>
          ) : (
            <FeaturePage
              activePage={activePage}
              navigate={navigate}
              userId={session?.user?.id || null}
              isGuest={isGuest}
            />
          )}

          <footer className="app-footer">
            <span>© 2026 Researchoir</span>
            <span>Research + Reservoir · Built for curious minds.</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
