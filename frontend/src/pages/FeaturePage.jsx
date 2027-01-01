import { useEffect, useMemo, useState } from "react";
import {
  UserRound,
  BrainCircuit,
  Network,
  BookOpen,
  GraduationCap,
  Target,
  Mail,
  ClipboardList,
  ArrowRight,
  Sparkles,
  Construction,
  Plus,
  Pencil,
  Trash2,
  X,
  BookMarked,
  RefreshCw,
  CheckCircle2,
  Search,
  ExternalLink,
  Lightbulb,
  Microscope,
} from "lucide-react";

import { supabase } from "../supabase";
import ProfessorDiscovery from "./ProfessorDiscovery";
import SavedResearchers from "./SavedResearchers";
import { PaperInsights, OutreachCopilot, ApplicationTracker } from "./ResearchAddons";
import {
  getGuestProfile,
  getGuestInterests,
  getGuestPapers,
  saveGuestInterests,
  saveGuestPapers,
} from "../data/guestDemoData";
/* -------------------------------------------------------
   PAGE INFORMATION
------------------------------------------------------- */

const pageData = {
  profile: {
    icon: UserRound,
    eyebrow: "STUDENT INTELLIGENCE",
    title: "Build your research identity.",
    description:
      "Manage your academic background, technical skills, projects and interests.",
    actions: [
      "Academic background",
      "Technical skills",
      "Projects and experience",
      "Research interests",
    ],
  },
  discovery: {
    icon: BrainCircuit,
    eyebrow: "RESEARCH INTELLIGENCE",
    title: "Discover your research direction.",
    description:
      "Explore research topics connected with your academic background and interests.",
    actions: [
      "Personalized research directions",
      "Emerging research areas",
      "Foundational concepts",
      "Potential research questions",
    ],
  },
  interdisciplinary: {
    icon: Network,
    eyebrow: "INTERDISCIPLINARY INTELLIGENCE",
    title: "Connect ideas across disciplines.",
    description: "Discover meaningful connections between academic fields.",
    actions: [
      "Discipline connections",
      "Emerging combinations",
      "Cross-domain opportunities",
      "Research possibilities",
    ],
  },
  papers: {
    icon: BookOpen,
    eyebrow: "ACADEMIC KNOWLEDGE",
    title: "Explore the research landscape.",
    description:
      "Build your personal library of research papers and publications.",
    actions: [
      "Save research papers",
      "Organize publications",
      "Search your library",
      "Explore research domains",
    ],
  },
  professors: {
    icon: GraduationCap,
    eyebrow: "MENTOR INTELLIGENCE",
    title: "Find researchers who align with your interests.",
    description:
      "Discover professors, research groups and academic institutions.",
    actions: [
      "Professor search",
      "Research group discovery",
      "Publication evidence",
      "Academic institutions",
    ],
  },
  compatibility: {
    icon: Target,
    eyebrow: "RESEARCH COMPATIBILITY ENGINE",
    title: "Discover where your skills meet research.",
    description:
      "Understand connections between your background and research directions.",
    actions: [
      "Skill alignment",
      "Interest mapping",
      "Missing prerequisites",
      "Compatibility explanations",
    ],
  },
  outreach: {
    icon: Mail,
    eyebrow: "OUTREACH INTELLIGENCE",
    title: "Start meaningful academic conversations.",
    description:
      "Prepare personalized academic emails using your research interests.",
    actions: [
      "Professor-specific emails",
      "Publication references",
      "Email personalization",
      "Follow-up drafts",
    ],
  },
  tracker: {
    icon: ClipboardList,
    eyebrow: "APPLICATION MANAGEMENT",
    title: "Keep your research journey organized.",
    description:
      "Manage academic opportunities, responses, deadlines and next steps.",
    actions: [
      "Email tracking",
      "Response management",
      "Opportunity tracking",
      "Deadline management",
    ],
  },
};

/* -------------------------------------------------------
   SHARED STYLES
------------------------------------------------------- */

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
    padding: "13px 14px",
    background: "#0b1425",
    color: "#f1f5f9",
    border: "1px solid #334155",
    borderRadius: "9px",
    outline: "none",
    fontSize: "14px",
    boxSizing: "border-box",
  },
  textarea: {
    width: "100%",
    minHeight: "110px",
    padding: "13px 14px",
    background: "#0b1425",
    color: "#f1f5f9",
    border: "1px solid #334155",
    borderRadius: "9px",
    outline: "none",
    fontSize: "14px",
    resize: "vertical",
    boxSizing: "border-box",
  },
  primaryButton: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "12px 18px",
    border: "none",
    borderRadius: "9px",
    background: "#2563eb",
    color: "#ffffff",
    cursor: "pointer",
    fontWeight: 600,
  },
  secondaryButton: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    padding: "9px 12px",
    border: "1px solid #334155",
    borderRadius: "8px",
    background: "#17243a",
    color: "#dbeafe",
    cursor: "pointer",
  },
  card: {
    background: "#0b1425",
    border: "1px solid #293a54",
    borderRadius: "12px",
    padding: "18px",
  },
  muted: {
    color: "#94a3b8",
    fontSize: "14px",
    lineHeight: 1.7,
  },
  label: {
    display: "grid",
    gap: "8px",
    color: "#cbd5e1",
    fontSize: "14px",
  },
};

/* -------------------------------------------------------
   SHARED COMPONENTS
------------------------------------------------------- */

function Breadcrumb({ navigate, current, parent }) {
  return (
    <div className="workspace-breadcrumb">
      <button onClick={() => navigate("home")}>Dashboard</button>
      <ArrowRight size={14} />
      {parent && (
        <>
          <button onClick={() => navigate(parent.id)}>{parent.label}</button>
          <ArrowRight size={14} />
        </>
      )}
      <span>{current}</span>
    </div>
  );
}

function StatusMessage({ error, success }) {
  return (
    <>
      {error && (
        <p role="alert" style={{ color: "#fca5a5", marginTop: "15px" }}>
          {error}
        </p>
      )}
      {success && (
        <p role="status" style={{ color: "#86efac", marginTop: "15px" }}>
          <CheckCircle2
            size={15}
            style={{ display: "inline", marginRight: "6px" }}
          />
          {success}
        </p>
      )}
    </>
  );
}

function FeatureHero({ icon: Icon, eyebrow, title, description }) {
  return (
    <section className="feature-hero">
      <div className="feature-hero-icon">
        <Icon size={34} />
      </div>
      <span className="section-eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      <p>{description}</p>
    </section>
  );
}

function EmptyState({ icon: Icon = BookMarked, title, description }) {
  return (
    <div
      style={{ textAlign: "center", padding: "38px 12px", color: "#94a3b8" }}>
      <Icon size={36} style={{ margin: "0 auto 12px", color: "#60a5fa" }} />
      <h3 style={{ color: "#e2e8f0", marginBottom: "8px" }}>{title}</h3>
      <p style={{ fontSize: "14px" }}>{description}</p>
    </div>
  );
}

/* -------------------------------------------------------
   RESEARCH INTERESTS
   Supabase table: research_interests
------------------------------------------------------- */

function ResearchInterests({ userId, navigate, isGuest }) {
  const [interests, setInterests] = useState([]);
  const [interestName, setInterestName] = useState("");
  const [proficiency, setProficiency] = useState("Beginner");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadInterests() {
    if (isGuest) {
  setInterests(getGuestInterests());
  setError("");
  setLoading(false);
  return;
}
    if (!userId) {
      setError(
        "Your student session could not be identified. Please log in again.",
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");

    const { data, error: fetchError } = await supabase
      .from("research_interests")
      .select("id, interest_name, proficiency_level, created_at")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (fetchError) {
      setError(fetchError.message);
    } else {
      setInterests(data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
  loadInterests();
}, [userId, isGuest]);
  function resetForm() {
    setInterestName("");
    setProficiency("Beginner");
    setEditingId(null);
  }

  
async function handleSubmit(event) {
  event.preventDefault();

  const cleanedName = interestName.trim();

  if (!cleanedName) {
    setError("Please enter a research interest.");
    return;
  }

  if (!isGuest && !userId) {
    setError("Please log in to manage your research interests.");
    return;
  }

  setSaving(true);
  setError("");
  setSuccess("");

  // Guest mode: save changes only in browser storage
  if (isGuest) {
    let updatedInterests;

    if (editingId !== null) {
      updatedInterests = interests.map((item) =>
        item.id === editingId
          ? {
              ...item,
              interest_name: cleanedName,
              proficiency_level: proficiency,
            }
          : item
      );
    } else {
      updatedInterests = [
        ...interests,
        {
          id: `guest-interest-${Date.now()}`,
          interest_name: cleanedName,
          proficiency_level: proficiency,
        },
      ];
    }

    const saved = saveGuestInterests(updatedInterests);

    if (saved) {
      setInterests(updatedInterests);
      setSuccess(
        editingId !== null
          ? "Research interest updated successfully."
          : "Research interest added successfully."
      );
      resetForm();
    } else {
      setError("Could not save your interest. Please try again.");
    }

    setSaving(false);
    return;
  }

  // Registered user mode: keep existing Supabase functionality
  if (editingId !== null) {
    const { error: updateError } = await supabase
      .from("research_interests")
      .update({
        interest_name: cleanedName,
        proficiency_level: proficiency,
      })
      .eq("id", editingId)
      .eq("user_id", userId);

    if (updateError) {
      setError(updateError.message);
    } else {
      setSuccess("Research interest updated successfully.");
      resetForm();
      await loadInterests();
    }
  } else {
    const { error: insertError } = await supabase
      .from("research_interests")
      .insert({
        user_id: userId,
        interest_name: cleanedName,
        proficiency_level: proficiency,
      });

    if (insertError) {
      setError(insertError.message);
    } else {
      setSuccess("Research interest added successfully.");
      resetForm();
      await loadInterests();
    }
  }

  setSaving(false);
}

  function startEditing(interest) {
    setEditingId(interest.id);
    setInterestName(interest.interest_name);
    setProficiency(interest.proficiency_level || "Beginner");
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  
async function deleteInterest(id) {
  if (
    !window.confirm("Are you sure you want to delete this research interest?")
  ) {
    return;
  }

  setError("");
  setSuccess("");

  // Guest mode: delete only from browser storage
  if (isGuest) {
    const updatedInterests = interests.filter(
      (item) => item.id !== id
    );

    const saved = saveGuestInterests(updatedInterests);

    if (saved) {
      setInterests(updatedInterests);
      setSuccess("Research interest deleted successfully.");

      if (editingId === id) resetForm();
    } else {
      setError("Could not delete this interest. Please try again.");
    }

    return;
  }

  // Registered user mode: retain existing Supabase deletion
  const { error: deleteError } = await supabase
    .from("research_interests")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (deleteError) {
    setError(deleteError.message);
  } else {
    setInterests((current) =>
      current.filter((item) => item.id !== id)
    );

    setSuccess("Research interest deleted successfully.");

    if (editingId === id) resetForm();
  }
}

  return (
    <div>
      <Breadcrumb
        navigate={navigate}
        current="Research Interests"
        parent={{ id: "profile", label: "Student Profile" }}
      />

      <FeatureHero
        icon={BookMarked}
        eyebrow="STUDENT RESEARCH PROFILE"
        title="What are you curious about?"
        description="Build your research identity by adding the topics and academic fields that interest you."
      />

      <section style={styles.panel}>
        <span className="section-eyebrow">
          {editingId !== null ? "EDIT INTEREST" : "ADD A NEW INTEREST"}
        </span>
        <h2 style={{ marginTop: "8px", color: "#f8fafc" }}>
          {editingId !== null
            ? "Update your interest"
            : "Add research interest"}
        </h2>
        <p style={styles.muted}>
          For example: Artificial Intelligence, Wireless Sensor Networks,
          Computer Vision or Robotics.
        </p>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "16px",
              marginTop: "20px",
            }}>
            <label style={styles.label}>
              Research interest
              <input
                style={styles.input}
                value={interestName}
                onChange={(event) => setInterestName(event.target.value)}
                placeholder="Enter a research topic"
                maxLength={120}
                required
              />
            </label>

            <label style={styles.label}>
              Your proficiency level
              <select
                style={styles.input}
                value={proficiency}
                onChange={(event) => setProficiency(event.target.value)}>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </label>
          </div>

          <StatusMessage error={error} success={success} />

          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "20px",
            }}>
            <button
              type="submit"
              style={styles.primaryButton}
              disabled={saving}>
              {saving ? (
                "Saving..."
              ) : editingId !== null ? (
                "Update interest"
              ) : (
                <>
                  <Plus size={17} /> Add interest
                </>
              )}
            </button>

            {editingId !== null && (
              <button
                type="button"
                style={styles.secondaryButton}
                onClick={resetForm}>
                <X size={16} /> Cancel editing
              </button>
            )}
          </div>
        </form>
      </section>

      <section style={styles.panel}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}>
          <div>
            <span className="section-eyebrow">YOUR SAVED DATA</span>
            <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
              My research interests
            </h2>
            <p style={styles.muted}>
              {interests.length} saved{" "}
              {interests.length === 1 ? "interest" : "interests"}
            </p>
          </div>
          <button
            type="button"
            style={styles.secondaryButton}
            onClick={loadInterests}
            disabled={loading}>
            <RefreshCw size={15} /> Refresh
          </button>
        </div>

        {loading ? (
          <p style={styles.muted}>Loading your research interests...</p>
        ) : interests.length === 0 ? (
          <EmptyState
            title="No interests added yet"
            description="Add your first research interest using the form above."
          />
        ) : (
          <div style={{ display: "grid", gap: "12px", marginTop: "22px" }}>
            {interests.map((interest) => (
              <article
                key={interest.id}
                style={{
                  ...styles.card,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "14px",
                  flexWrap: "wrap",
                }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "13px",
                  }}>
                  <BrainCircuit size={25} color="#60a5fa" />
                  <div>
                    <h3
                      style={{ color: "#f1f5f9", fontSize: "15px", margin: 0 }}>
                      {interest.interest_name}
                    </h3>
                    <span style={{ color: "#94a3b8", fontSize: "12px" }}>
                      {interest.proficiency_level || "Not specified"}
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "9px" }}>
                  <button
                    type="button"
                    style={styles.secondaryButton}
                    onClick={() => startEditing(interest)}>
                    <Pencil size={15} /> Edit
                  </button>
                  <button
                    type="button"
                    style={{ ...styles.secondaryButton, color: "#fca5a5" }}
                    onClick={() => deleteInterest(interest.id)}>
                    <Trash2 size={15} /> Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="feature-next">
        <Sparkles size={23} />
        <div>
          <strong>Next step</strong>
          <p>
            Your interests help personalize research discovery and
            interdisciplinary recommendations.
          </p>
        </div>
        <button onClick={() => navigate("discovery")}>
          Research discovery <ArrowRight size={16} />
        </button>
      </section>
    </div>
  );
}

/* -------------------------------------------------------
   RESEARCH EXPLORER
   Supabase table: research_papers
------------------------------------------------------- */

function ResearchExplorer({ userId, navigate, isGuest }) {
  const [papers, setPapers] = useState([]);
  const [title, setTitle] = useState("");
  const [authors, setAuthors] = useState("");
  const [abstract, setAbstract] = useState("");
  const [year, setYear] = useState("");
  const [domain, setDomain] = useState("");
  const [paperUrl, setPaperUrl] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  
async function loadPapers() {
  // Guest mode: load illustrative demo papers
  if (isGuest) {
    setError("");
    setPapers(getGuestPapers());
    setLoading(false);
    return;
  }

  // Registered user mode
  if (!userId) {
    setError("Your session could not be identified. Please log in again.");
    setLoading(false);
    return;
  }

  setLoading(true);
  setError("");

  const { data, error: fetchError } = await supabase
    .from("research_papers")
    .select(
      "id, title, authors, abstract, publication_year, research_domain, paper_url, created_at",
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (fetchError) {
    setError(fetchError.message);
  } else {
    setPapers(data || []);
  }

  setLoading(false);
}


  useEffect(() => {
  loadPapers();
}, [userId, isGuest]);

  function resetForm() {
    setTitle("");
    setAuthors("");
    setAbstract("");
    setYear("");
    setDomain("");
    setPaperUrl("");
    setEditingId(null);
  }

  function startEditing(paper) {
    setEditingId(paper.id);
    setTitle(paper.title || "");
    setAuthors(paper.authors || "");
    setAbstract(paper.abstract || "");
    setYear(paper.publication_year || "");
    setDomain(paper.research_domain || "");
    setPaperUrl(paper.paper_url || "");
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  
async function handleSubmit(event) {
  event.preventDefault();

  if ((!isGuest && !userId) || !title.trim()) {
    setError("Please enter a paper title and make sure you are logged in.");
    return;
  }

  if (
    year &&
    (!Number.isInteger(Number(year)) ||
      Number(year) < 1900 ||
      Number(year) > new Date().getFullYear() + 1)
  ) {
    setError("Please enter a valid publication year.");
    return;
  }

  if (paperUrl && !/^https?:\/\/.+/i.test(paperUrl.trim())) {
    setError("Please enter a valid URL beginning with http:// or https://.");
    return;
  }

  setSaving(true);
  setError("");
  setSuccess("");

  const paperData = {
    title: title.trim(),
    authors: authors.trim(),
    abstract: abstract.trim(),
    publication_year: year ? Number(year) : null,
    research_domain: domain.trim(),
    paper_url: paperUrl.trim() || null,
  };

  // Guest mode: save only in browser storage
  if (isGuest) {
    let updatedPapers;

    if (editingId !== null) {
      updatedPapers = papers.map((paper) =>
        paper.id === editingId
          ? { ...paper, ...paperData }
          : paper
      );
    } else {
      updatedPapers = [
        ...papers,
        {
          id: `guest-paper-${Date.now()}`,
          ...paperData,
        },
      ];
    }

    const saved = saveGuestPapers(updatedPapers);

    if (saved) {
      setPapers(updatedPapers);
      setSuccess(
        editingId !== null
          ? "Research paper updated successfully."
          : "Research paper saved successfully."
      );
      resetForm();
    } else {
      setError("Could not save the research paper. Please try again.");
    }

    setSaving(false);
    return;
  }

  // Registered user mode: preserve Supabase functionality
  let result;

  if (editingId !== null) {
    result = await supabase
      .from("research_papers")
      .update(paperData)
      .eq("id", editingId)
      .eq("user_id", userId);
  } else {
    result = await supabase
      .from("research_papers")
      .insert({ ...paperData, user_id: userId });
  }

  if (result.error) {
    setError(result.error.message);
  } else {
    setSuccess(
      editingId !== null
        ? "Research paper updated successfully."
        : "Research paper saved successfully."
    );
    resetForm();
    await loadPapers();
  }

  setSaving(false);
}


  
async function deletePaper(id) {
  if (!window.confirm("Are you sure you want to delete this saved paper?")) {
    return;
  }

  setError("");
  setSuccess("");

  // Guest mode: delete only from browser storage
  if (isGuest) {
    const updatedPapers = papers.filter(
      (paper) => paper.id !== id
    );

    const saved = saveGuestPapers(updatedPapers);

    if (saved) {
      setPapers(updatedPapers);
      setSuccess("Research paper deleted successfully.");

      if (editingId === id) resetForm();
    } else {
      setError("Could not delete the research paper. Please try again.");
    }

    return;
  }

  // Registered user mode: retain Supabase deletion
  const { error: deleteError } = await supabase
    .from("research_papers")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);

  if (deleteError) {
    setError(deleteError.message);
  } else {
    setPapers((current) =>
      current.filter((paper) => paper.id !== id)
    );

    setSuccess("Research paper deleted successfully.");

    if (editingId === id) resetForm();
  }
}


  const filteredPapers = papers.filter((paper) =>
    `${paper.title || ""} ${paper.authors || ""} ${paper.research_domain || ""} ${paper.abstract || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <div>
      <Breadcrumb navigate={navigate} current="Research Explorer" />

      <FeatureHero
        icon={BookOpen}
        eyebrow="ACADEMIC KNOWLEDGE"
        title="Build your research library."
        description="Save research publications, organize your reading and create a personal collection of academic work."
      />

      <section style={styles.panel}>
        <span className="section-eyebrow">
          {editingId !== null ? "EDIT PUBLICATION" : "ADD PUBLICATION"}
        </span>
        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          {editingId !== null
            ? "Update research paper"
            : "Save a research paper"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
              gap: "16px",
              marginTop: "20px",
            }}>
            <label style={styles.label}>
              Paper title *
              <input
                style={styles.input}
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="Enter publication title"
                required
              />
            </label>
            <label style={styles.label}>
              Authors
              <input
                style={styles.input}
                value={authors}
                onChange={(event) => setAuthors(event.target.value)}
                placeholder="Author names"
              />
            </label>
            <label style={styles.label}>
              Publication year
              <input
                style={styles.input}
                type="number"
                min="1900"
                max={new Date().getFullYear() + 1}
                value={year}
                onChange={(event) => setYear(event.target.value)}
                placeholder="e.g. 2025"
              />
            </label>
            <label style={styles.label}>
              Research domain
              <input
                style={styles.input}
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                placeholder="e.g. Artificial Intelligence"
              />
            </label>
          </div>

          <label style={{ ...styles.label, marginTop: "16px" }}>
            Abstract or notes
            <textarea
              style={styles.textarea}
              value={abstract}
              onChange={(event) => setAbstract(event.target.value)}
              placeholder="Add the abstract or your reading notes..."
            />
          </label>

          <label style={{ ...styles.label, marginTop: "16px" }}>
            Paper URL
            <input
              style={styles.input}
              type="url"
              value={paperUrl}
              onChange={(event) => setPaperUrl(event.target.value)}
              placeholder="https://example.com/research-paper"
            />
          </label>

          <StatusMessage error={error} success={success} />

          <div
            style={{
              display: "flex",
              gap: "10px",
              marginTop: "20px",
              flexWrap: "wrap",
            }}>
            <button
              type="submit"
              style={styles.primaryButton}
              disabled={saving}>
              {saving ? (
                "Saving..."
              ) : editingId !== null ? (
                "Update paper"
              ) : (
                <>
                  <Plus size={17} /> Save paper
                </>
              )}
            </button>
            {editingId !== null && (
              <button
                type="button"
                style={styles.secondaryButton}
                onClick={resetForm}>
                <X size={16} /> Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section style={styles.panel}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}>
          <div>
            <span className="section-eyebrow">YOUR LIBRARY</span>
            <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
              Saved research papers
            </h2>
            <p style={styles.muted}>{papers.length} saved publications</p>
          </div>
          <button
            style={styles.secondaryButton}
            onClick={loadPapers}
            disabled={loading}>
            <RefreshCw size={15} /> Refresh
          </button>
        </div>

        <div style={{ position: "relative", marginTop: "18px" }}>
          <Search
            size={17}
            style={{
              position: "absolute",
              left: "13px",
              top: "14px",
              color: "#94a3b8",
            }}
          />
          <input
            style={{ ...styles.input, paddingLeft: "40px" }}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search saved papers..."
          />
        </div>

        {loading ? (
          <p style={styles.muted}>Loading your research library...</p>
        ) : filteredPapers.length === 0 ? (
          <EmptyState
            title="No matching papers"
            description="Save a research paper using the form above, or try another search."
          />
        ) : (
          <div style={{ display: "grid", gap: "13px", marginTop: "20px" }}>
            {filteredPapers.map((paper) => (
              <article key={paper.id} style={styles.card}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                  }}>
                  <div style={{ flex: 1, minWidth: "220px" }}>
                    <h3 style={{ color: "#f1f5f9", margin: "0 0 8px" }}>
                      {paper.title}
                    </h3>
                    <p style={styles.muted}>
                      {paper.authors || "Authors not specified"}
                    </p>
                    <div
                      style={{
                        display: "flex",
                        gap: "8px",
                        flexWrap: "wrap",
                        marginTop: "10px",
                      }}>
                      {paper.publication_year && (
                        <span style={{ color: "#93c5fd", fontSize: "12px" }}>
                          {paper.publication_year}
                        </span>
                      )}
                      {paper.research_domain && (
                        <span style={{ color: "#86efac", fontSize: "12px" }}>
                          {paper.research_domain}
                        </span>
                      )}
                    </div>
                    {paper.abstract && (
                      <p style={{ ...styles.muted, marginTop: "12px" }}>
                        {paper.abstract}
                      </p>
                    )}
                    {paper.paper_url && (
                      <a
                        href={paper.paper_url}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: "#93c5fd",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          marginTop: "10px",
                          fontSize: "13px",
                        }}>
                        Open publication <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      alignItems: "flex-start",
                    }}>
                    <button
                      style={styles.secondaryButton}
                      onClick={() => startEditing(paper)}>
                      <Pencil size={14} /> Edit
                    </button>
                    <button
                      style={{ ...styles.secondaryButton, color: "#fca5a5" }}
                      onClick={() => deletePaper(paper.id)}>
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section className="feature-next">
        <Sparkles size={23} />
        <div>
          <strong>Continue your research journey</strong>
          <p>
            Your saved papers can help identify research themes and
            interdisciplinary connections.
          </p>
        </div>
        <button onClick={() => navigate("discovery")}>
          Research discovery <ArrowRight size={16} />
        </button>
      </section>
    </div>
  );
}

/* -------------------------------------------------------
   KEYWORD RECOGNITION FOR DISCOVERY
------------------------------------------------------- */

function normalize(value) {
  return (value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const fieldAliases = {
  "Artificial Intelligence": [
    "artificial intelligence",
    "ai",
    "machine intelligence",
  ],
  "Machine Learning": [
    "machine learning",
    "ml",
    "ann",
    "neural network",
    "deep learning",
  ],
  "Wireless Sensor Networks": [
    "wireless sensor",
    "wsn",
    "sensor network",
    "leach",
    "routing",
  ],
  "Internet of Things": ["internet of things", "iot"],
  Healthcare: ["healthcare", "health", "medical", "medicine"],
  Agriculture: ["agriculture", "agricultural", "farming", "crop"],
  Cybersecurity: [
    "cybersecurity",
    "cyber security",
    "network security",
    "intrusion detection",
  ],
  "Cloud Computing": ["cloud computing", "cloud", "distributed computing"],
  "Data Science": ["data science", "data analysis", "statistics"],
  Education: ["education", "educational", "learning systems"],
  "Computer Vision": [
    "computer vision",
    "image processing",
    "image recognition",
  ],
  Robotics: ["robotics", "robot", "autonomous navigation"],
  "Edge Computing": ["edge computing", "edge processing"],
};

function findFields(text) {
  const normalized = ` ${normalize(text)} `;

  return Object.entries(fieldAliases)
    .filter(([, aliases]) =>
      aliases.some((alias) => normalized.includes(` ${normalize(alias)} `)),
    )
    .map(([field]) => field);
}

/* -------------------------------------------------------
   RESEARCH DISCOVERY
------------------------------------------------------- */

const discoveryTopics = [
  {
    title: "Energy-Efficient Wireless Sensor Networks",
    domain: "Wireless Sensor Networks",
    description:
      "Study how routing, clustering and intelligent node selection can reduce energy consumption.",
    questions: [
      "How can cluster-head selection improve network lifetime?",
      "How does multi-hop routing affect energy consumption?",
      "Can neural networks improve routing decisions?",
    ],
    methods:
      "Network simulation, LEACH-based clustering, ANN models and energy analysis.",
    keywords: ["wsn", "sensor", "routing", "energy", "leach", "ann"],
  },
  {
    title: "AI for Network Optimization",
    domain: "Artificial Intelligence",
    description:
      "Investigate how intelligent algorithms can improve network performance and resource allocation.",
    questions: [
      "Can machine learning predict network congestion?",
      "How can AI improve routing efficiency?",
      "Which optimization methods perform best under changing network conditions?",
    ],
    methods: "Machine learning, optimization algorithms and simulation.",
    keywords: [
      "ai",
      "artificial intelligence",
      "network",
      "routing",
      "ann",
      "optimization",
    ],
  },
  {
    title: "IoT and Smart Environments",
    domain: "Internet of Things",
    description:
      "Explore connected devices, sensor systems and intelligent environmental monitoring.",
    questions: [
      "How can IoT sensors improve environmental monitoring?",
      "What communication methods are suitable for smart environments?",
      "How can edge computing reduce system latency?",
    ],
    methods:
      "IoT architecture, sensors, communication protocols and data analysis.",
    keywords: ["iot", "sensor", "smart", "environment", "edge"],
  },
  {
    title: "Data Science for Predictive Analysis",
    domain: "Data Science",
    description:
      "Use data-driven approaches to identify patterns and develop predictive models.",
    questions: [
      "Which features contribute most to prediction accuracy?",
      "How does data quality influence model performance?",
      "How can statistical methods support predictive analysis?",
    ],
    methods:
      "Data preprocessing, exploratory analysis, statistics and machine learning.",
    keywords: [
      "data",
      "statistics",
      "prediction",
      "machine learning",
      "analysis",
    ],
  },
  {
    title: "Cybersecurity and Intelligent Threat Detection",
    domain: "Cybersecurity",
    description:
      "Study how intelligent systems can identify unusual network activity and security threats.",
    questions: [
      "How can machine learning detect suspicious network traffic?",
      "Which features are useful for intrusion detection?",
      "How can false-positive rates be reduced?",
    ],
    methods:
      "Network datasets, feature engineering, classification and evaluation.",
    keywords: [
      "cybersecurity",
      "security",
      "network",
      "detection",
      "machine learning",
    ],
  },
  {
    title: "Computer Vision and Image Understanding",
    domain: "Computer Vision",
    description:
      "Explore algorithms that help computers extract useful information from images and video.",
    questions: [
      "How do image preprocessing techniques affect model accuracy?",
      "Which approaches are useful for image classification?",
      "How can computer vision systems work under limited computing resources?",
    ],
    methods:
      "Image processing, feature extraction, classification and model evaluation.",
    keywords: ["computer vision", "image", "recognition", "machine learning"],
  },
  {
    title: "Cloud and Edge Computing",
    domain: "Cloud Computing",
    description:
      "Investigate how distributed computing architectures support modern applications.",
    questions: [
      "How does edge computing affect response time?",
      "Which tasks should be processed locally or in the cloud?",
      "How can distributed systems reduce communication overhead?",
    ],
    methods:
      "Architecture design, benchmarking, latency analysis and simulation.",
    keywords: ["cloud", "edge", "distributed", "iot", "computing"],
  },
  {
    title: "Natural Language Processing",
    domain: "Artificial Intelligence",
    description:
      "Explore computational methods for analyzing and understanding human language.",
    questions: [
      "How can language models classify text?",
      "What preprocessing methods improve text analysis?",
      "How can NLP systems handle domain-specific vocabulary?",
    ],
    methods:
      "Text preprocessing, embeddings, classification and language-model evaluation.",
    keywords: [
      "nlp",
      "language",
      "text",
      "artificial intelligence",
      "machine learning",
    ],
  },
];

function ResearchDiscovery({ userId, navigate, isGuest }) {
  const [profile, setProfile] = useState(null);
  const [interests, setInterests] = useState([]);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  async function loadData() {
  if (isGuest) {
    setError("");
    setProfile(getGuestProfile());
    setInterests(getGuestInterests());
    setPapers(getGuestPapers());
    setLoading(false);
    return;
  }

  if (!userId) {
    setError("Please log in again to access your research information.");
    setLoading(false);
    return;
  }

    setLoading(true);
    setError("");

    const [profileResult, interestResult, paperResult] = await Promise.all([
      supabase
        .from("profiles")
        .select("full_name, university, degree, department, academic_year, bio")
        .eq("id", userId)
        .maybeSingle(),

      supabase
        .from("research_interests")
        .select("interest_name, proficiency_level")
        .eq("user_id", userId),

      supabase
        .from("research_papers")
        .select("title, authors, abstract, research_domain")
        .eq("user_id", userId),
    ]);

    const errors = [
      profileResult.error,
      interestResult.error,
      paperResult.error,
    ].filter(Boolean);

    if (errors.length) {
      setError(errors.map((item) => item.message).join(" | "));
    } else {
      setProfile(profileResult.data);
      setInterests(interestResult.data || []);
      setPapers(paperResult.data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
  loadData();
}, [userId, isGuest]);

  const studentText = useMemo(
    () =>
      [
        profile?.degree,
        profile?.department,
        profile?.bio,
        ...interests.map((item) => item.interest_name),
        ...papers.map((item) => item.title),
        ...papers.map((item) => item.abstract),
        ...papers.map((item) => item.research_domain),
      ]
        .filter(Boolean)
        .join(" "),
    [profile, interests, papers],
  );

  const matchedFields = useMemo(() => findFields(studentText), [studentText]);

  const recommendations = discoveryTopics
    .map((topic) => {
      const text = normalize(
        `${topic.title} ${topic.domain} ${topic.keywords.join(" ")}`,
      );
      const matches = matchedFields.filter((field) =>
        text.includes(normalize(field)),
      );

      const interestMatches = interests.filter(
        (interest) =>
          text.includes(normalize(interest.interest_name)) ||
          normalize(interest.interest_name).includes(normalize(topic.domain)),
      );

      return {
        ...topic,
        score: matches.length + interestMatches.length,
        matchedInterests: interestMatches.map((item) => item.interest_name),
      };
    })
    .sort((a, b) => b.score - a.score);

  const visibleTopics = recommendations.filter((topic) =>
    normalize(`${topic.title} ${topic.domain} ${topic.description}`).includes(
      normalize(search),
    ),
  );

  return (
    <div>
      <Breadcrumb navigate={navigate} current="Research Discovery" />

      <FeatureHero
        icon={BrainCircuit}
        eyebrow="RESEARCH INTELLIGENCE"
        title="Discover your research direction."
        description="Explore research topics connected with your academic background, saved interests and publications."
      />

      <section style={styles.panel}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}>
          <div>
            <span className="section-eyebrow">YOUR RESEARCH PROFILE</span>
            <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
              {profile?.full_name || "Your research overview"}
            </h2>
            <p style={styles.muted}>
              {profile?.department || "Department not added"} ·{" "}
              {profile?.degree || "Degree not added"}
            </p>
          </div>
          <button
            style={styles.secondaryButton}
            onClick={loadData}
            disabled={loading}>
            <RefreshCw size={15} /> Refresh
          </button>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
            gap: "12px",
            marginTop: "18px",
          }}>
          {[
            ["Research interests", interests.length],
            ["Saved papers", papers.length],
            ["Recognized fields", matchedFields.length],
          ].map(([label, value]) => (
            <div key={label} style={styles.card}>
              <p style={styles.muted}>{label}</p>
              <h2 style={{ color: "#f8fafc", margin: "8px 0 0" }}>{value}</h2>
            </div>
          ))}
        </div>

        <StatusMessage error={error} />
      </section>

      <section style={styles.panel}>
        <span className="section-eyebrow">IDENTIFIED RESEARCH AREAS</span>
        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          Your research fields
        </h2>

        {matchedFields.length === 0 ? (
          <p style={styles.muted}>
            Add interests such as Artificial Intelligence, Wireless Sensor
            Networks, IoT or Data Science to identify research fields.
          </p>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "9px",
              marginTop: "16px",
            }}>
            {matchedFields.map((field) => (
              <span
                key={field}
                style={{
                  padding: "9px 13px",
                  borderRadius: "20px",
                  background: "#172f50",
                  border: "1px solid #31537c",
                  color: "#bfdbfe",
                  fontSize: "13px",
                }}>
                {field}
              </span>
            ))}
          </div>
        )}

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "18px",
          }}>
          <button
            style={styles.secondaryButton}
            onClick={() => navigate("interests")}>
            Manage interests <ArrowRight size={15} />
          </button>
          <button
            style={styles.secondaryButton}
            onClick={() => navigate("papers")}>
            Research Explorer <ArrowRight size={15} />
          </button>
          <button
            style={styles.secondaryButton}
            onClick={() => navigate("profile")}>
            Student Profile <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section style={styles.panel}>
        <span className="section-eyebrow">
          PERSONALIZED RESEARCH DIRECTIONS
        </span>
        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          Explore possible research topics
        </h2>
        <p style={styles.muted}>
          Topics are ranked using keyword matches with your profile, interests
          and saved papers.
        </p>

        <div style={{ position: "relative", marginTop: "18px" }}>
          <Search
            size={17}
            style={{
              position: "absolute",
              left: "13px",
              top: "14px",
              color: "#94a3b8",
            }}
          />
          <input
            style={{ ...styles.input, paddingLeft: "40px" }}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search research topics..."
          />
        </div>

        {loading ? (
          <p style={styles.muted}>Loading your recommendations...</p>
        ) : visibleTopics.length === 0 ? (
          <EmptyState
            title="No matching topics"
            description="Try another search term."
          />
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(245px,1fr))",
              gap: "14px",
              marginTop: "20px",
            }}>
            {visibleTopics.map((topic) => (
              <article key={topic.title} style={styles.card}>
                <Lightbulb size={23} color="#93c5fd" />
                <h3 style={{ color: "#f1f5f9", marginTop: "13px" }}>
                  {topic.title}
                </h3>
                <span style={{ color: "#86efac", fontSize: "12px" }}>
                  {topic.domain}
                </span>
                <p style={styles.muted}>{topic.description}</p>

                <div
                  style={{
                    marginTop: "12px",
                    color: "#93c5fd",
                    fontSize: "12px",
                  }}>
                  {topic.score > 0
                    ? `${topic.score} keyword match(es)`
                    : "Explore this topic"}
                </div>

                <details style={{ marginTop: "14px", color: "#cbd5e1" }}>
                  <summary style={{ cursor: "pointer" }}>
                    Research questions and methods
                  </summary>
                  <ul style={{ lineHeight: 1.8, fontSize: "13px" }}>
                    {topic.questions.map((question) => (
                      <li key={question}>{question}</li>
                    ))}
                  </ul>
                  <p style={styles.muted}>{topic.methods}</p>
                </details>
              </article>
            ))}
          </div>
        )}
      </section>

      <p style={{ ...styles.muted, marginTop: "18px" }}>
        Note: These recommendations use transparent keyword matching and a
        built-in topic library. They are not generated by an AI model or
        verified against live academic literature.
      </p>

      <section className="feature-next">
        <Sparkles size={23} />
        <div>
          <strong>Explore interdisciplinary research</strong>
          <p>
            Combine your research areas to discover possible cross-domain
            directions.
          </p>
        </div>
        <button onClick={() => navigate("interdisciplinary")}>
          Explore connections <ArrowRight size={16} />
        </button>
      </section>
    </div>
  );
}

/* -------------------------------------------------------
   INTERDISCIPLINARY RESEARCH
------------------------------------------------------- */

const interdisciplinaryTopics = [
  {
    fields: ["Artificial Intelligence", "Wireless Sensor Networks"],
    title: "AI-Based Energy Optimization in Wireless Sensor Networks",
    explanation:
      "Artificial Intelligence can analyze sensor-network conditions and help make more efficient routing and cluster-head decisions.",
    questions: [
      "How can neural networks improve cluster-head selection?",
      "Can machine learning reduce energy consumption in multi-hop sensor networks?",
      "How does AI-based routing compare with conventional routing algorithms?",
    ],
    methods:
      "ANN models, LEACH-based clustering, multi-hop routing simulation and energy analysis.",
    tags: ["AI", "ANN", "WSN", "Energy", "Routing"],
  },
  {
    fields: ["Machine Learning", "Agriculture"],
    title: "Machine Learning for Smart Agriculture",
    explanation:
      "Machine learning can use agricultural data to support crop monitoring, prediction and resource management.",
    questions: [
      "Can machine learning predict crop conditions using environmental data?",
      "How can data-driven models support irrigation decisions?",
      "Which features are most useful for agricultural prediction?",
    ],
    methods:
      "Dataset collection, data preprocessing, classification, regression and model evaluation.",
    tags: ["Machine Learning", "Agriculture", "Prediction", "Data"],
  },
  {
    fields: ["Internet of Things", "Healthcare"],
    title: "IoT-Based Healthcare Monitoring",
    explanation:
      "IoT devices can collect measurements and transmit them to monitoring systems.",
    questions: [
      "How can IoT systems improve remote health monitoring?",
      "What communication challenges affect wearable monitoring devices?",
      "How can edge computing reduce delay in healthcare monitoring?",
    ],
    methods:
      "IoT architecture, sensor integration, communication analysis and prototype development.",
    tags: ["IoT", "Healthcare", "Sensors", "Monitoring"],
  },
  {
    fields: ["Cybersecurity", "Cloud Computing"],
    title: "Security and Threat Detection in Cloud Systems",
    explanation:
      "Cloud computing creates distributed environments where cybersecurity methods can help identify suspicious activities.",
    questions: [
      "How can machine learning identify abnormal cloud activity?",
      "What factors influence cloud intrusion detection performance?",
      "How can cloud systems reduce false-positive security alerts?",
    ],
    methods:
      "Security datasets, threat analysis, classification and performance evaluation.",
    tags: ["Cybersecurity", "Cloud", "Detection", "Security"],
  },
  {
    fields: ["Artificial Intelligence", "Healthcare"],
    title: "AI-Assisted Healthcare Data Analysis",
    explanation:
      "AI methods can analyze healthcare datasets to identify patterns and support research.",
    questions: [
      "How do different machine-learning models perform on healthcare datasets?",
      "How does data quality affect predictive accuracy?",
      "How can interpretable models support healthcare analysis?",
    ],
    methods:
      "Data preprocessing, machine learning, model comparison and explainability.",
    tags: ["AI", "Healthcare", "Prediction", "Data"],
  },
  {
    fields: ["Internet of Things", "Agriculture"],
    title: "IoT-Based Smart Agriculture Systems",
    explanation:
      "Connected sensors can collect field information and support data-driven agricultural monitoring.",
    questions: [
      "How can IoT sensors support soil and environmental monitoring?",
      "How can sensor networks reduce unnecessary water usage?",
      "What communication architecture is suitable for agricultural IoT?",
    ],
    methods:
      "Sensor networks, IoT communication, embedded systems and field-data analysis.",
    tags: ["IoT", "Agriculture", "Sensors", "Smart Farming"],
  },
  {
    fields: ["Artificial Intelligence", "Cybersecurity"],
    title: "Intelligent Cyber Threat Detection",
    explanation:
      "AI techniques can analyze network activity to identify patterns associated with potential security threats.",
    questions: [
      "Can machine learning detect unusual network traffic?",
      "Which features improve intrusion detection?",
      "How can detection systems balance accuracy and false alarms?",
    ],
    methods:
      "Network datasets, feature engineering, classification and evaluation.",
    tags: ["AI", "Cybersecurity", "Networks", "Detection"],
  },
  {
    fields: ["Cloud Computing", "Internet of Things"],
    title: "Cloud and Edge Computing for IoT",
    explanation:
      "IoT devices generate data that can be processed using cloud and edge computing architectures.",
    questions: [
      "How does edge processing affect IoT response time?",
      "Which workloads should be processed locally?",
      "How can cloud-edge architectures reduce communication overhead?",
    ],
    methods:
      "Architecture design, system benchmarking, latency analysis and simulation.",
    tags: ["Cloud", "IoT", "Edge", "Distributed Systems"],
  },
  {
    fields: ["Data Science", "Agriculture"],
    title: "Data-Driven Agricultural Analysis",
    explanation:
      "Data science can help researchers study agricultural patterns and build predictive models.",
    questions: [
      "Which environmental factors are associated with crop performance?",
      "How accurately can data models predict agricultural outcomes?",
      "How does dataset size affect prediction performance?",
    ],
    methods:
      "Data analysis, statistics, visualization and predictive modelling.",
    tags: ["Data Science", "Agriculture", "Statistics", "Prediction"],
  },
  {
    fields: ["Artificial Intelligence", "Education"],
    title: "AI-Based Personalized Learning Systems",
    explanation:
      "AI methods can analyze learning data to explore personalized educational recommendations.",
    questions: [
      "Can learning analytics identify individual learning patterns?",
      "How can recommendation systems personalize learning resources?",
      "How should personalized learning effectiveness be evaluated?",
    ],
    methods:
      "Learning datasets, recommendation systems, classification and evaluation.",
    tags: ["AI", "Education", "Learning Analytics", "Prediction"],
  },
];

function InterdisciplinaryResearch({ userId, navigate, isGuest }) {
  const [profile, setProfile] = useState(null);
  const [interests, setInterests] = useState([]);
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  async function loadData() {
  if (isGuest) {
    setError("");
    setProfile(getGuestProfile());
    setInterests(getGuestInterests());
    setPapers(getGuestPapers());
    setLoading(false);
    return;
  }

  if (!userId) {
    setError("Please log in again to access your research information.");
    setLoading(false);
    return;
  }

    setLoading(true);
    setError("");

    const [profileResult, interestResult, paperResult] = await Promise.all([
      supabase
        .from("profiles")
        .select("full_name, university, degree, department, academic_year, bio")
        .eq("id", userId)
        .maybeSingle(),

      supabase
        .from("research_interests")
        .select("interest_name, proficiency_level")
        .eq("user_id", userId),

      supabase
        .from("research_papers")
        .select("title, authors, abstract, research_domain")
        .eq("user_id", userId),
    ]);

    const errors = [
      profileResult.error,
      interestResult.error,
      paperResult.error,
    ].filter(Boolean);

    if (errors.length) {
      setError(errors.map((item) => item.message).join(" | "));
    } else {
      setProfile(profileResult.data);
      setInterests(interestResult.data || []);
      setPapers(paperResult.data || []);
    }

    setLoading(false);
  }

  useEffect(() => {
  loadData();
}, [userId, isGuest]);

  const studentText = [
    profile?.degree,
    profile?.department,
    profile?.bio,
    ...interests.map((item) => item.interest_name),
    ...papers.map((item) => item.title),
    ...papers.map((item) => item.abstract),
    ...papers.map((item) => item.research_domain),
  ]
    .filter(Boolean)
    .join(" ");

  const matchedFields = findFields(studentText);

  const recommendations = interdisciplinaryTopics
    .map((topic) => {
      const matches = topic.fields.filter((field) =>
        matchedFields.includes(field),
      );
      return { ...topic, matches, score: matches.length };
    })
    .filter((topic) => topic.score > 0)
    .sort((a, b) => b.score - a.score);

  const visibleRecommendations = recommendations.filter((topic) =>
    normalize(
      `${topic.title} ${topic.fields.join(" ")} ${topic.tags.join(" ")}`,
    ).includes(normalize(search)),
  );

  const selectedTopic = recommendations.find(
    (topic) => topic.title === selected,
  );

  return (
    <div>
      <Breadcrumb navigate={navigate} current="Interdisciplinary Research" />

      <FeatureHero
        icon={Network}
        eyebrow="INTERDISCIPLINARY INTELLIGENCE"
        title="Connect ideas across disciplines."
        description="Discover research opportunities that combine different academic fields using your existing interests, profile and saved papers."
      />

      <section style={styles.panel}>
        <span className="section-eyebrow">YOUR ACADEMIC BACKGROUND</span>
        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          {profile?.full_name || "Your research overview"}
        </h2>
        <p style={styles.muted}>
          {profile?.department || "Department not added"} ·{" "}
          {profile?.degree || "Degree not added"}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
            gap: "12px",
            marginTop: "18px",
          }}>
          {[
            ["Research interests", interests.length],
            ["Saved papers", papers.length],
            ["Identified fields", matchedFields.length],
          ].map(([label, value]) => (
            <div key={label} style={styles.card}>
              <p style={styles.muted}>{label}</p>
              <h2 style={{ color: "#f8fafc", margin: "8px 0 0" }}>{value}</h2>
            </div>
          ))}
        </div>

        <StatusMessage error={error} />

        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "18px",
          }}>
          <button
            style={styles.secondaryButton}
            onClick={() => navigate("profile")}>
            Student profile <ArrowRight size={15} />
          </button>
          <button
            style={styles.secondaryButton}
            onClick={() => navigate("interests")}>
            Research interests <ArrowRight size={15} />
          </button>
          <button
            style={styles.secondaryButton}
            onClick={() => navigate("papers")}>
            Research papers <ArrowRight size={15} />
          </button>
          <button
            style={styles.secondaryButton}
            onClick={loadData}
            disabled={loading}>
            <RefreshCw size={15} /> Refresh
          </button>
        </div>
      </section>

      <section style={styles.panel}>
        <span className="section-eyebrow">YOUR RESEARCH FIELDS</span>
        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          Identified academic areas
        </h2>
        <p style={styles.muted}>
          These fields are identified from keywords in your profile, research
          interests and saved papers.
        </p>

        {loading ? (
          <p style={styles.muted}>Loading your information...</p>
        ) : matchedFields.length === 0 ? (
          <p style={{ color: "#fbbf24" }}>
            No recognized research fields found yet. Add interests or papers
            containing terms such as AI, IoT, Wireless Sensor Networks or Data
            Science.
          </p>
        ) : (
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "9px",
              marginTop: "16px",
            }}>
            {matchedFields.map((field) => (
              <span
                key={field}
                style={{
                  padding: "9px 13px",
                  borderRadius: "20px",
                  background: "#172f50",
                  border: "1px solid #31537c",
                  color: "#bfdbfe",
                  fontSize: "13px",
                }}>
                {field}
              </span>
            ))}
          </div>
        )}
      </section>

      <section style={styles.panel}>
        <span className="section-eyebrow">CROSS-DOMAIN RESEARCH</span>
        <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
          Interdisciplinary opportunities
        </h2>
        <p style={styles.muted}>
          Combinations are ranked by how many of their fields match your
          identified academic areas.
        </p>

        <div style={{ position: "relative", marginTop: "18px" }}>
          <Search
            size={17}
            style={{
              position: "absolute",
              left: "13px",
              top: "14px",
              color: "#94a3b8",
            }}
          />
          <input
            style={{ ...styles.input, paddingLeft: "40px" }}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search interdisciplinary topics..."
          />
        </div>

        {loading ? (
          <p style={styles.muted}>Generating research combinations...</p>
        ) : visibleRecommendations.length === 0 ? (
          <EmptyState
            title={
              recommendations.length === 0
                ? "No direct interdisciplinary matches yet"
                : "No matching topics"
            }
            description={
              recommendations.length === 0
                ? "Add more research interests or papers to discover combinations."
                : "Try another search term."
            }
            icon={Microscope}
          />
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(245px,1fr))",
              gap: "14px",
              marginTop: "20px",
            }}>
            {visibleRecommendations.map((topic) => (
              <article key={topic.title} style={styles.card}>
                <Network size={23} color="#93c5fd" />
                <p
                  style={{
                    color: "#86efac",
                    fontSize: "12px",
                    marginTop: "10px",
                  }}>
                  {topic.score}/2 fields matched
                </p>
                <h3 style={{ color: "#f1f5f9", marginTop: "8px" }}>
                  {topic.title}
                </h3>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "7px",
                    marginTop: "12px",
                  }}>
                  {topic.fields.map((field) => (
                    <span
                      key={field}
                      style={{
                        padding: "6px 9px",
                        borderRadius: "15px",
                        background: topic.matches.includes(field)
                          ? "#173b35"
                          : "#263449",
                        color: topic.matches.includes(field)
                          ? "#86efac"
                          : "#cbd5e1",
                        fontSize: "11px",
                      }}>
                      {field}
                    </span>
                  ))}
                </div>

                <p style={styles.muted}>{topic.explanation}</p>

                <button
                  style={{ ...styles.secondaryButton, marginTop: "8px" }}
                  onClick={() => setSelected(topic.title)}>
                  Explore combination <ArrowRight size={15} />
                </button>
              </article>
            ))}
          </div>
        )}
      </section>

      {selectedTopic && (
        <section style={styles.panel}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "12px",
            }}>
            <div>
              <span className="section-eyebrow">INTERDISCIPLINARY TOPIC</span>
              <h2 style={{ color: "#f8fafc", marginTop: "8px" }}>
                {selectedTopic.title}
              </h2>
            </div>
            <button
              style={styles.secondaryButton}
              onClick={() => setSelected(null)}>
              <X size={16} /> Close
            </button>
          </div>

          <h3 style={{ color: "#bfdbfe", marginTop: "22px" }}>
            Why these fields connect
          </h3>
          <p style={styles.muted}>{selectedTopic.explanation}</p>

          <h3 style={{ color: "#bfdbfe", marginTop: "22px" }}>
            Possible research questions
          </h3>
          <ol
            style={{ color: "#cbd5e1", lineHeight: 1.9, paddingLeft: "22px" }}>
            {selectedTopic.questions.map((question) => (
              <li key={question}>{question}</li>
            ))}
          </ol>

          <h3 style={{ color: "#bfdbfe", marginTop: "22px" }}>
            Suggested research methods
          </h3>
          <p style={styles.muted}>{selectedTopic.methods}</p>

          <h3 style={{ color: "#bfdbfe", marginTop: "22px" }}>
            Related keywords
          </h3>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {selectedTopic.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  background: "#172f50",
                  color: "#bfdbfe",
                  padding: "7px 11px",
                  borderRadius: "18px",
                  fontSize: "12px",
                }}>
                {tag}
              </span>
            ))}
          </div>

          <p style={{ ...styles.muted, marginTop: "22px" }}>
            These are suggested directions, not verified research gaps. Review
            current academic literature before finalizing a research problem.
          </p>

          <button
            style={{ ...styles.secondaryButton, marginTop: "12px" }}
            onClick={() => navigate("papers")}>
            <BookOpen size={16} /> Open Research Explorer
          </button>
        </section>
      )}

      <p style={{ ...styles.muted, marginTop: "18px" }}>
        Note: These suggestions use keyword matching and a built-in topic
        library. They are not AI-generated or verified against live academic
        literature.
      </p>

      <section className="feature-next">
        <Sparkles size={23} />
        <div>
          <strong>Keep expanding your research profile</strong>
          <p>
            Add more interests and publications to discover additional
            connections.
          </p>
        </div>
        <button onClick={() => navigate("interests")}>
          Add interests <ArrowRight size={16} />
        </button>
      </section>
    </div>
  );
}

/* -------------------------------------------------------
   OTHER MODULES
------------------------------------------------------- */

function PlaceholderPage({ activePage, navigate }) {
  const data = pageData[activePage] || pageData.discovery;
  const Icon = data.icon;

  return (
    <div className="feature-workspace">
      <Breadcrumb navigate={navigate} current={data.eyebrow} />

      <FeatureHero
        icon={Icon}
        eyebrow={data.eyebrow}
        title={data.title}
        description={data.description}
      />

      <section className="feature-capabilities">
        <div className="section-title-row">
          <div>
            <span className="section-eyebrow">MODULE CAPABILITIES</span>
            <h2>What you can explore here</h2>
          </div>
        </div>

        <div className="capability-grid">
          {data.actions.map((action, index) => (
            <div className="capability-card" key={action}>
              <div className="capability-number">0{index + 1}</div>
              <div>
                <strong>{action}</strong>
                <p>This capability will be implemented in this module.</p>
              </div>
              <ArrowRight size={17} />
            </div>
          ))}
        </div>
      </section>

      {activePage === "profile" ? (
        <section className="feature-next">
          <BookMarked size={23} />
          <div>
            <strong>Manage your research interests</strong>
            <p>
              Add the research topics and academic fields you want to explore.
            </p>
          </div>
          <button onClick={() => navigate("interests")}>
            Open interests <ArrowRight size={16} />
          </button>
        </section>
      ) : (
        <section className="feature-next">
          <Sparkles size={23} />
          <div>
            <strong>Your next step</strong>
            <p>Continue building your personalized research journey.</p>
          </div>
          <button onClick={() => navigate("profile")}>
            Open profile <ArrowRight size={16} />
          </button>
        </section>
      )}
    </div>
  );
}

/* -------------------------------------------------------
   MAIN FEATURE PAGE ROUTER
------------------------------------------------------- */ ("professors");

export default function FeaturePage({ activePage, navigate, userId, isGuest }) {
  if (activePage === "interests") {
    return (
  <ResearchInterests
    userId={userId}
    navigate={navigate}
    isGuest={isGuest}
  />
);
  }

  if (activePage === "papers") {
    return (
      <>
        <ResearchExplorer userId={userId} navigate={navigate} isGuest={isGuest} />
        <PaperInsights />
      </>
    );
  }

  if (activePage === "discovery") {
  return (
    <ResearchDiscovery
      userId={userId}
      navigate={navigate}
      isGuest={isGuest}
    />
  );
}

if (activePage === "interdisciplinary") {
  return (
    <InterdisciplinaryResearch
      userId={userId}
      navigate={navigate}
      isGuest={isGuest}
    />
  );
}
  if (activePage === "saved-researchers") {
    return <SavedResearchers userId={userId} navigate={navigate} isGuest={isGuest} />;
  }
  if (activePage === "professors") {
    return <ProfessorDiscovery userId={userId} navigate={navigate} isGuest={isGuest} />;
  }
  if (activePage === "outreach") {
    return <><PlaceholderPage activePage={activePage} navigate={navigate} /><OutreachCopilot isGuest={isGuest} /></>;
  }
  if (activePage === "tracker") {
    return <><PlaceholderPage activePage={activePage} navigate={navigate} /><ApplicationTracker /></>;
  }

  return <PlaceholderPage activePage={activePage} navigate={navigate} />;
}
