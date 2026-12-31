
import { useEffect, useState } from "react";
import {
  BookmarkCheck,
  Trash2,
  RefreshCw,
  ExternalLink,
  GraduationCap
} from "lucide-react";
import { supabase } from "../supabase";
import {
  getGuestSavedResearchers,
  saveGuestSavedResearchers,
} from "../data/guestDemoData";

export default function SavedResearchers({ userId, navigate, isGuest = false }) {
  const [researchers, setResearchers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  async function loadResearchers() {
  if (isGuest) {
    setResearchers(getGuestSavedResearchers());
    setError("");
    setLoading(false);
    return;
  }

  if (!userId) {
    setError("Your session could not be identified. Please log in again.");
    setLoading(false);
    return;
  }

  setLoading(true);
  setError("");

  const { data, error: fetchError } = await supabase
    .from("saved_researchers")
    .select("id, openalex_id, full_name, primary_institution, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (fetchError) {
    setError(fetchError.message);
  } else {
    setResearchers(data || []);
  }

  setLoading(false);
}
 useEffect(() => {
  loadResearchers();
}, [userId, isGuest]);
  async function removeResearcher(id) {
    if (!window.confirm("Remove this researcher from your saved list?")) {
      return;
    }

    setDeletingId(id);
    setError("");
    setSuccess("");
    if (isGuest) {
  const updatedResearchers = researchers.filter(
    (researcher) => researcher.id !== id
  );

  saveGuestSavedResearchers(updatedResearchers);
  setResearchers(updatedResearchers);
  setSuccess("Demo researcher removed from your saved list.");
  setDeletingId(null);
  return;
}

    const { error: deleteError } = await supabase
      .from("saved_researchers")
      .delete()
      .eq("id", id)
      .eq("user_id", userId);

    if (deleteError) {
      setError(deleteError.message);
    } else {
      setResearchers(current =>
        current.filter(researcher => researcher.id !== id)
      );
      setSuccess("Researcher removed from your saved list.");
    }

    setDeletingId(null);
  }

  function getProfileUrl(openalexId) {
    if (!openalexId) return null;

    return openalexId.startsWith("http")
      ? openalexId
      : `https://openalex.org/${openalexId}`;
  }

  const panelStyle = {
    background: "#111a2d",
    border: "1px solid #26344d",
    borderRadius: "16px",
    padding: "24px",
    marginTop: "24px"
  };

  const cardStyle = {
    background: "#0b1425",
    border: "1px solid #293a54",
    borderRadius: "12px",
    padding: "18px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap"
  };

  const buttonStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    padding: "9px 12px",
    border: "1px solid #334155",
    borderRadius: "8px",
    background: "#17243a",
    color: "#dbeafe",
    cursor: "pointer"
  };

  return (
    <div>
      <div className="workspace-breadcrumb">
        <button onClick={() => navigate("home")}>Dashboard</button>
        <span>›</span>
        <span>Saved Researchers</span>
      </div>

      <section className="feature-hero">
        <div className="feature-hero-icon">
          <BookmarkCheck size={34} />
        </div>
        <span className="section-eyebrow">YOUR RESEARCH COLLECTION</span>
        <h1>Your saved researchers.</h1>
        <p>
          Keep track of researchers and academic mentors you want to explore
          or contact in the future.
        </p>
      </section>

      <section style={panelStyle}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap"
        }}>
          <div>
            <span className="section-eyebrow">PERSONAL SHORTLIST</span>
            <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
              My saved researchers
            </h2>
            <p style={{ color: "#94a3b8", fontSize: "14px" }}>
              {researchers.length} saved{" "}
              {researchers.length === 1 ? "researcher" : "researchers"}
            </p>
          </div>

          <button
            type="button"
            style={buttonStyle}
            onClick={loadResearchers}
            disabled={loading}
          >
            <RefreshCw size={15} /> Refresh
          </button>
        </div>

        {error && (
          <p role="alert" style={{ color: "#fca5a5", marginTop: "15px" }}>
            {error}
          </p>
        )}

        {success && (
          <p role="status" style={{ color: "#86efac", marginTop: "15px" }}>
            {success}
          </p>
        )}

        {loading ? (
          <p style={{ color: "#94a3b8", marginTop: "20px" }}>
            Loading your saved researchers...
          </p>
        ) : researchers.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "38px 12px",
            color: "#94a3b8"
          }}>
            <GraduationCap
              size={38}
              style={{ margin: "0 auto 12px", color: "#60a5fa" }}
            />
            <h3 style={{ color: "#e2e8f0" }}>
              No saved researchers yet
            </h3>
            <p style={{ fontSize: "14px" }}>
              Visit Professor Discovery and save researchers you are
              interested in. They will appear here.
            </p>
            <button
              type="button"
              style={{ ...buttonStyle, marginTop: "16px" }}
              onClick={() => navigate("professors")}
            >
              Explore professors
            </button>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "13px", marginTop: "22px" }}>
            {researchers.map(researcher => {
              const profileUrl = getProfileUrl(researcher.openalex_id);

              return (
                <article key={researcher.id} style={cardStyle}>
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "13px",
                    flex: 1,
                    minWidth: "200px"
                  }}>
                    <GraduationCap size={27} color="#60a5fa" />

                    <div>
                      <h3 style={{
                        color: "#f1f5f9",
                        fontSize: "16px",
                        margin: "0 0 6px"
                      }}>
                        {researcher.full_name || "Name unavailable"}
                      </h3>

                      <p style={{
                        color: "#94a3b8",
                        fontSize: "13px",
                        margin: 0
                      }}>
                        {researcher.primary_institution ||
                          "Institution not available"}
                      </p>

                      {profileUrl && (
                        <a
                          href={profileUrl}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            color: "#93c5fd",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "5px",
                            marginTop: "9px",
                            fontSize: "13px"
                          }}
                        >
                          Open OpenAlex profile <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    style={{ ...buttonStyle, color: "#fca5a5" }}
                    onClick={() => removeResearcher(researcher.id)}
                    disabled={deletingId === researcher.id}
                  >
                    <Trash2 size={15} />
                    {deletingId === researcher.id ? "Removing..." : "Remove"}
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
