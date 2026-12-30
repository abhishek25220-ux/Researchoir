import { useEffect, useMemo, useState } from "react";
import {
  GraduationCap,
  Search,
  Bookmark,
  BookmarkCheck,
  RefreshCw,
  Mail,
  ExternalLink,
  Building2,
  Microscope,
  Users,
  X,
} from "lucide-react";
import { supabase } from "../supabase";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "https://researchoir-backend.onrender.com";

const styles = {
  panel: {
    background: "#111a2d",
    border: "1px solid #26344d",
    borderRadius: "16px",
    padding: "24px",
    marginTop: "24px",
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    background: "#0b1425",
    color: "#f1f5f9",
    border: "1px solid #334155",
    borderRadius: "9px",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  button: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "10px 14px",
    border: "1px solid #334155",
    borderRadius: "9px",
    background: "#17243a",
    color: "#dbeafe",
    cursor: "pointer",
    fontWeight: 600,
  },
  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "11px 15px",
    border: "none",
    borderRadius: "9px",
    background: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: 600,
  },
  card: {
    background: "#0b1425",
    border: "1px solid #293a54",
    borderRadius: "12px",
    padding: "19px",
    minWidth: 0,
  },
  muted: {
    color: "#94a3b8",
    fontSize: "13px",
    lineHeight: 1.7,
  },
  label: {
    display: "grid",
    gap: "8px",
    color: "#cbd5e1",
    fontSize: "13px",
  },
};

export default function ProfessorDiscovery({ userId, navigate }) {
  const [researchers, setResearchers] = useState([]);
  const [savedResearchers, setSavedResearchers] = useState([]);
  const [search, setSearch] = useState("");
  const [institutionFilter, setInstitutionFilter] =
    useState("All institutions");
  const [view, setView] = useState("all");

  const [loading, setLoading] = useState(false);
  const [savedLoading, setSavedLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [searchedQuery, setSearchedQuery] = useState("");
  const [totalResearchers, setTotalResearchers] = useState(0);

  // Load saved researchers from Supabase.
  async function loadSavedResearchers() {
    if (!userId) {
      setSavedLoading(false);
      return;
    }

    setSavedLoading(true);

    const { data, error: savedError } = await supabase
      .from("saved_researchers")
      .select(
        "id, openalex_id, full_name, primary_institution, created_at"
      )
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (savedError) {
      setError(`Could not load your shortlist: ${savedError.message}`);
      setSavedResearchers([]);
    } else {
      setSavedResearchers(data || []);
    }

    setSavedLoading(false);
  }

  useEffect(() => {
    loadSavedResearchers();
  }, [userId]);

  // Search real researchers through the FastAPI/OpenAlex backend.
  async function searchResearchers(event) {
    if (event) event.preventDefault();

    const query = search.trim();

    if (query.length < 2) {
      setError("Enter at least two characters to search for researchers.");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");
    setResearchers([]);
    setTotalResearchers(0);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/researchers/search?q=${encodeURIComponent(
          query
        )}&limit=30`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || "The researcher search could not be completed."
        );
      }

      // Backend response uses "results" and "count".
      const records = Array.isArray(result.results)
        ? result.results
        : [];

      setResearchers(records);
      setTotalResearchers(result.count ?? records.length);
      setSearchedQuery(query);
      setInstitutionFilter("All institutions");

      if (records.length === 0) {
        setError(
          "No researchers were found. Try a different research topic."
        );
      }
    }  catch (searchError) {
  console.error("Researcher search failed:", searchError);

  setError(
    `Could not connect to Researchoir backend: ${searchError.message}. Please try again.`
  );
}
     finally {
      setLoading(false);
    }
  }

  // Save or remove a researcher from the personal shortlist.
  async function toggleSaved(researcher) {
    if (!userId || savingId !== null) return;

    const researcherId = researcher.openalex_id;

    if (!researcherId) {
      setError("This researcher does not have a valid OpenAlex ID.");
      return;
    }

    setSavingId(researcherId);
    setError("");
    setSuccess("");

    const existing = savedResearchers.find(
      (item) => item.openalex_id === researcherId
    );

    if (existing) {
      const { error: deleteError } = await supabase
        .from("saved_researchers")
        .delete()
        .eq("user_id", userId)
        .eq("openalex_id", researcherId);

      if (deleteError) {
        setError(`Could not remove researcher: ${deleteError.message}`);
      } else {
        setSavedResearchers((current) =>
          current.filter((item) => item.openalex_id !== researcherId)
        );

        setSuccess(
          `${researcher.full_name} removed from your shortlist.`
        );
      }
    } else {
      const primaryInstitution =
        researcher.primary_institution ||
        researcher.institutions?.[0] ||
        "Institution not specified";

      const { data, error: insertError } = await supabase
        .from("saved_researchers")
        .insert({
          user_id: userId,
          openalex_id: researcherId,
          full_name: researcher.full_name,
          primary_institution: primaryInstitution,
        })
        .select(
          "id, openalex_id, full_name, primary_institution, created_at"
        )
        .single();

      if (insertError) {
        setError(`Could not save researcher: ${insertError.message}`);
      } else {
        setSavedResearchers((current) => [data, ...current]);
        setSuccess(
          `${researcher.full_name} added to your shortlist.`
        );
      }
    }

    setSavingId(null);
  }

  const institutions = useMemo(() => {
    const values = researchers.flatMap(
      (researcher) => researcher.institutions || []
    );

    return [
      "All institutions",
      ...new Set(
        values.filter(Boolean).sort((a, b) => a.localeCompare(b))
      ),
    ];
  }, [researchers]);

  const filteredResearchers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (view === "saved") {
      return savedResearchers.filter((researcher) => {
        const searchableText = [
          researcher.full_name,
          researcher.primary_institution,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();

        return !query || searchableText.includes(query);
      });
    }

    return researchers.filter((researcher) => {
      const searchableText = [
        researcher.full_name,
        researcher.academic_position,
        ...(researcher.institutions || []),
        ...(researcher.publications || []).map((paper) => paper.title),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      const matchesInstitution =
        institutionFilter === "All institutions" ||
        (researcher.institutions || []).includes(institutionFilter);

      return matchesSearch && matchesInstitution;
    });
  }, [
    researchers,
    savedResearchers,
    search,
    institutionFilter,
    view,
  ]);

  function clearFilters() {
    setSearch("");
    setInstitutionFilter("All institutions");
  }

  function isSaved(researcherId) {
    return savedResearchers.some(
      (item) => item.openalex_id === researcherId
    );
  }

  return (
    <div className="feature-workspace">
      <div className="workspace-breadcrumb">
        <button onClick={() => navigate("home")}>Dashboard</button>
        <span>›</span>
        <span>Professor Discovery</span>
      </div>

      <section className="feature-hero">
        <div className="feature-hero-icon">
          <GraduationCap size={34} />
        </div>

        <span className="section-eyebrow">
          MENTOR INTELLIGENCE
        </span>

        <h1>Find researchers who align with your interests.</h1>

        <p>
          Discover academic researchers through real publication data,
          explore their research contributions and build a personal
          shortlist for future academic outreach.
        </p>
      </section>

      <section style={styles.panel}>
        <span className="section-eyebrow">
          LIVE RESEARCHER DISCOVERY
        </span>

        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          Explore academic researchers
        </h2>

        <p style={styles.muted}>
          Search research topics, names and academic fields. Results are
          retrieved from OpenAlex through your Researchoir backend.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
            gap: "12px",
            marginTop: "20px",
          }}
        >
          <div style={styles.card}>
            <Users size={21} color="#93c5fd" />
            <p style={styles.muted}>Search results</p>
            <h2 style={{ color: "#f8fafc", margin: 0 }}>
              {totalResearchers}
            </h2>
          </div>

          <div style={styles.card}>
            <BookmarkCheck size={21} color="#86efac" />
            <p style={styles.muted}>My shortlist</p>
            <h2 style={{ color: "#f8fafc", margin: 0 }}>
              {savedResearchers.length}
            </h2>
          </div>

          <div style={styles.card}>
            <Building2 size={21} color="#c4b5fd" />
            <p style={styles.muted}>Institutions found</p>
            <h2 style={{ color: "#f8fafc", margin: 0 }}>
              {institutions.length - 1}
            </h2>
          </div>
        </div>

        <form
          onSubmit={searchResearchers}
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "22px",
          }}
        >
          <div style={{ position: "relative", flex: "1 1 250px" }}>
            <Search
              size={17}
              style={{
                position: "absolute",
                left: "13px",
                top: "13px",
                color: "#94a3b8",
              }}
            />

            <input
              style={{ ...styles.input, paddingLeft: "40px" }}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Try machine learning, robotics, AI..."
              aria-label="Search researchers"
            />
          </div>

          <button
            type="submit"
            style={{
              ...styles.primaryButton,
              opacity: loading ? 0.7 : 1,
            }}
            disabled={loading}
          >
            <Search size={16} />
            {loading ? "Searching..." : "Search researchers"}
          </button>
        </form>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            marginTop: "20px",
          }}
        >
          <div style={{ display: "flex", gap: "9px", flexWrap: "wrap" }}>
            <button
              type="button"
              onClick={() => setView("all")}
              style={{
                ...styles.button,
                background: view === "all" ? "#1d4ed8" : "#17243a",
                borderColor: view === "all" ? "#3b82f6" : "#334155",
              }}
            >
              All researchers
            </button>

            <button
              type="button"
              onClick={() => setView("saved")}
              style={{
                ...styles.button,
                background: view === "saved" ? "#1d4ed8" : "#17243a",
                borderColor: view === "saved" ? "#3b82f6" : "#334155",
              }}
            >
              <Bookmark size={15} />
              My shortlist ({savedResearchers.length})
            </button>
          </div>

          <button
            type="button"
            style={styles.button}
            onClick={() => {
              if (view === "saved") {
                loadSavedResearchers();
              } else if (search.trim().length >= 2) {
                searchResearchers();
              }
            }}
            disabled={loading || savedLoading}
          >
            <RefreshCw size={15} />
            Refresh
          </button>
        </div>

        {view === "all" && (
          <div style={{ marginTop: "17px" }}>
            <label style={styles.label}>
              Filter by institution

              <select
                style={styles.input}
                value={institutionFilter}
                onChange={(event) =>
                  setInstitutionFilter(event.target.value)
                }
              >
                {institutions.map((institution) => (
                  <option key={institution} value={institution}>
                    {institution}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "17px",
          }}
        >
          <p style={styles.muted}>
            {view === "all"
              ? searchedQuery
                ? `Results for "${searchedQuery}"`
                : "Enter a topic or researcher name to begin discovery."
              : "Your personally saved researchers."}
          </p>

          <button
            type="button"
            style={styles.button}
            onClick={clearFilters}
          >
            <X size={14} />
            Clear filters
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
      </section>

      <section style={styles.panel}>
        <span className="section-eyebrow">
          {view === "saved"
            ? "YOUR PERSONAL COLLECTION"
            : "OPENALEX DISCOVERY"}
        </span>

        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          {view === "saved"
            ? "My saved researchers"
            : "Researcher results"}
        </h2>

        {loading && view === "all" ? (
          <p style={styles.muted}>
            Searching academic research records...
          </p>
        ) : savedLoading && view === "saved" ? (
          <p style={styles.muted}>Loading your shortlist...</p>
        ) : filteredResearchers.length === 0 ? (
          <div style={{ textAlign: "center", padding: "35px 12px" }}>
            {view === "saved" ? (
              <Bookmark size={35} color="#60a5fa" />
            ) : (
              <Microscope size={35} color="#60a5fa" />
            )}

            <h3 style={{ color: "#e2e8f0", marginTop: "13px" }}>
              {view === "saved"
                ? "Your shortlist is empty"
                : searchedQuery
                  ? "No matching researchers found"
                  : "Start your researcher discovery"}
            </h3>

            <p style={styles.muted}>
              {view === "saved"
                ? "Search for researchers and save the people whose work matches your interests."
                : searchedQuery
                  ? "Try another research topic or change your filters."
                  : "Search for a research topic to discover researchers and their publications."}
            </p>

            {view === "saved" && (
              <button
                type="button"
                style={styles.primaryButton}
                onClick={() => setView("all")}
              >
                Browse researchers
              </button>
            )}
          </div>
        ) : (
          <>
            <p style={styles.muted}>
              Showing {filteredResearchers.length}{" "}
              {view === "saved"
                ? "saved researchers"
                : "researchers"}.
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
                gap: "15px",
                marginTop: "18px",
              }}
            >
              {filteredResearchers.map((researcher) => {
                const researcherId = researcher.openalex_id;
                const researcherSaved = isSaved(researcherId);
                const isSaving = savingId === researcherId;

                return (
                  <article key={researcherId} style={styles.card}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          width: "43px",
                          height: "43px",
                          borderRadius: "12px",
                          display: "grid",
                          placeItems: "center",
                          background: "#172f50",
                          color: "#93c5fd",
                          flexShrink: 0,
                        }}
                      >
                        <GraduationCap size={23} />
                      </div>

                      <button
                        type="button"
                        style={{
                          ...styles.button,
                          color: researcherSaved ? "#86efac" : "#dbeafe",
                          opacity: isSaving ? 0.6 : 1,
                        }}
                        onClick={() => toggleSaved(researcher)}
                        disabled={savingId !== null}
                        aria-label={
                          researcherSaved
                            ? "Remove from shortlist"
                            : "Save to shortlist"
                        }
                      >
                        {researcherSaved ? (
                          <>
                            <BookmarkCheck size={16} />
                            {isSaving ? "Updating..." : "Saved"}
                          </>
                        ) : (
                          <>
                            <Bookmark size={16} />
                            {isSaving ? "Saving..." : "Save"}
                          </>
                        )}
                      </button>
                    </div>

                    <h3
                      style={{
                        color: "#f1f5f9",
                        margin: "17px 0 7px",
                      }}
                    >
                      {researcher.full_name}
                    </h3>

                    <p
                      style={{
                        color: "#93c5fd",
                        fontSize: "13px",
                        margin: "0 0 12px",
                      }}
                    >
                      {researcher.institutions?.length
                        ? researcher.institutions.join(", ")
                        : researcher.primary_institution ||
                          "Institution not specified"}
                    </p>

                    <div style={{ display: "grid", gap: "9px" }}>
                      <div>
                        <span style={{ color: "#64748b", fontSize: "11px" }}>
                          ACADEMIC POSITION
                        </span>

                        <p
                          style={{
                            color: "#cbd5e1",
                            fontSize: "13px",
                            margin: "3px 0 0",
                          }}
                        >
                          {researcher.academic_position || "Not verified"}
                        </p>
                      </div>

                      <div>
                        <span style={{ color: "#64748b", fontSize: "11px" }}>
                          DATA SOURCE
                        </span>

                        <p
                          style={{
                            color: "#cbd5e1",
                            fontSize: "13px",
                            margin: "3px 0 0",
                          }}
                        >
                          {researcher.profile_source || "OpenAlex"}
                        </p>
                      </div>

                      {researcher.publications?.length > 0 && (
                        <div>
                          <span style={{ color: "#64748b", fontSize: "11px" }}>
                            RECENT PUBLICATIONS IN RESULTS
                          </span>

                          <div
                            style={{
                              display: "grid",
                              gap: "10px",
                              marginTop: "8px",
                            }}
                          >
                            {researcher.publications.map((paper, index) => (
                              <div
                                key={`${paper.title}-${index}`}
                                style={{
                                  borderLeft: "2px solid #3b82f6",
                                  paddingLeft: "10px",
                                }}
                              >
                                <p
                                  style={{
                                    color: "#cbd5e1",
                                    fontSize: "12px",
                                    lineHeight: 1.5,
                                    margin: 0,
                                  }}
                                >
                                  {paper.title || "Untitled publication"}
                                </p>

                                <span
                                  style={{
                                    color: "#64748b",
                                    fontSize: "11px",
                                  }}
                                >
                                  {paper.publication_year ||
                                    "Year unavailable"}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "12px",
                        marginTop: "17px",
                        paddingTop: "14px",
                        borderTop: "1px solid #293a54",
                      }}
                    >
                      {researcher.profile_url && (
                        <a
                          href={researcher.profile_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "#86efac",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "12px",
                            textDecoration: "none",
                          }}
                        >
                          Open researcher profile
                          <ExternalLink size={13} />
                        </a>
                      )}

                      {researcher.openalex_id && (
                        <a
                          href={researcher.openalex_id}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            color: "#93c5fd",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            fontSize: "12px",
                            textDecoration: "none",
                          }}
                        >
                          OpenAlex record
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </section>

      <section className="feature-next">
        <Mail size={23} />

        <div>
          <strong>Ready to contact a researcher?</strong>
          <p>
            Save researchers first, then use your shortlist when preparing
            personalized academic outreach.
          </p>
        </div>

        <button onClick={() => navigate("outreach")}>
          Open Outreach Copilot
        </button>
      </section>
    </div>
  );
}