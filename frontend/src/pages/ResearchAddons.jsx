import { useMemo, useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "https://researchoir-backend.onrender.com";
const panel = { background: "#111a2d", border: "1px solid #26344d", borderRadius: 16, padding: 22, marginTop: 22, color: "#e2e8f0" };
const field = { width: "100%", boxSizing: "border-box", padding: "12px 13px", borderRadius: 9, border: "1px solid #334155", background: "#0b1425", color: "#f8fafc" };
const primary = { padding: "11px 16px", border: 0, borderRadius: 9, background: "#2563eb", color: "white", fontWeight: 650, cursor: "pointer" };
const muted = { color: "#94a3b8", lineHeight: 1.65, fontSize: 14 };

function readList(key) {
  try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(value) ? value : []; } catch { return []; }
}
function writeList(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

export function PaperInsights() {
  const [query, setQuery] = useState("");
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [expanded, setExpanded] = useState("");
  async function searchPapers(event) {
    event.preventDefault(); if (query.trim().length < 2) return;
    setLoading(true); setError("");
    try {
      const response = await fetch(`${API_BASE_URL}/api/papers/search?q=${encodeURIComponent(query.trim())}&limit=10`);
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "Paper search is temporarily unavailable.");
      setPapers(data.results || []);
    } catch (err) { setError(`${err.message} You can still use your saved research library above.`); }
    finally { setLoading(false); }
  }
  return <section style={panel}>
    <div style={{ color: "#93c5fd", fontSize: 11, letterSpacing: 1.5, fontWeight: 700 }}>ADDED FEATURE · LIVE PAPER EXPLORATION</div>
    <h2 style={{ margin: "8px 0" }}>Research paper analysis</h2>
    <p style={muted}>Search academic publications and inspect abstracts, authors, publication details, keywords and evidence-based reading leads.</p>
    <form onSubmit={searchPapers} style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16 }}>
      <input style={{ ...field, flex: "1 1 240px" }} value={query} onChange={e => setQuery(e.target.value)} placeholder="e.g. energy efficient wireless sensor networks" />
      <button style={primary} disabled={loading}>{loading ? "Searching…" : "Search papers"}</button>
    </form>
    {error && <p style={{ color: "#fca5a5" }}>{error}</p>}
    {papers.map((paper, index) => <article key={paper.id || index} style={{ borderTop: "1px solid #293a54", paddingTop: 15, marginTop: 15 }}>
      <h3 style={{ margin: "0 0 7px", fontSize: 16 }}>{paper.title}</h3>
      <p style={muted}>{(paper.authors || []).slice(0, 5).join(", ") || "Authors not listed"} · {paper.year || "Year unavailable"} · {paper.venue || "Publication venue unavailable"}</p>
      <p style={muted}>{paper.abstract ? `${paper.abstract.slice(0, 380)}${paper.abstract.length > 380 ? "…" : ""}` : "Abstract not available from the source."}</p>
      <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
        <button type="button" style={{ ...primary, background: "#243650" }} onClick={() => setExpanded(expanded === paper.id ? "" : paper.id)}>{expanded === paper.id ? "Hide analysis" : "View analysis"}</button>
        {paper.url && <a href={paper.url} target="_blank" rel="noreferrer" style={{ color: "#93c5fd", alignSelf: "center" }}>Open publication ↗</a>}
      </div>
      {expanded === paper.id && <div style={{ ...muted, marginTop: 12, padding: 13, background: "#0b1425", borderRadius: 9 }}>
        <strong style={{ color: "#e2e8f0" }}>Keywords / topics:</strong> {paper.keywords?.join(", ") || "Not supplied by the publication index."}<br />
        <strong style={{ color: "#e2e8f0" }}>Research-gap exploration:</strong> The abstract can help identify limitations, untested settings and future-work statements. Treat these as reading prompts; verify any proposed gap against the full paper and related work.<br />
        <strong style={{ color: "#e2e8f0" }}>Source:</strong> {paper.source || "OpenAlex"}
      </div>}
    </article>)}
    {!loading && papers.length === 0 && !error && <p style={muted}>Search a topic to retrieve matching academic publications.</p>}
  </section>;
}

export function OutreachCopilot({ isGuest }) {
  const [student, setStudent] = useState(isGuest ? "Asha Sharma" : "");
  const [degree, setDegree] = useState(isGuest ? "B.Tech" : "");
  const [interest, setInterest] = useState("");
  const [professor, setProfessor] = useState("");
  const [institution, setInstitution] = useState("");
  const [paper, setPaper] = useState("");
  const [goal, setGoal] = useState("Discuss potential research opportunities");
  const [draft, setDraft] = useState("");
  function generate(event) {
    event.preventDefault();
    setDraft(`Subject: Prospective student interested in ${interest || "your research"}\n\nDear ${professor || "Professor"},\n\nMy name is ${student || "[Your Name]"}, and I am a ${degree || "[Degree / Year]"} student${institution ? ` at ${institution}` : ""}. I am particularly interested in ${interest || "your research area"}. ${paper ? `I recently came across your work, “${paper},” and found its research direction especially interesting. ` : ""}\n\nI am writing to ask whether there may be an opportunity to learn more about your group's work or contribute to a suitable research project. My current goal is to ${goal.toLowerCase()}. I would be grateful for any guidance on relevant opportunities or preparation that you would recommend.\n\nI would be happy to share my CV and further details about my background. Thank you for your time and consideration.\n\nSincerely,\n${student || "[Your Name]"}`);
  }
  return <section style={panel}>
    <div style={{ color: "#93c5fd", fontSize: 11, letterSpacing: 1.5, fontWeight: 700 }}>ADDED FEATURE · ACADEMIC OUTREACH</div>
    <h2 style={{ margin: "8px 0" }}>AI Outreach Copilot</h2>
    <p style={muted}>Create a tailored first-contact email using your profile, research interests and a professor's publication. Review and personalise it before sending.</p>
    <form onSubmit={generate} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 12, marginTop: 16 }}>
      <label>Name<input style={field} value={student} onChange={e => setStudent(e.target.value)} placeholder="Your name" /></label>
      <label>Degree / year<input style={field} value={degree} onChange={e => setDegree(e.target.value)} placeholder="B.Tech, 2nd year" /></label>
      <label>Professor name<input style={field} value={professor} onChange={e => setProfessor(e.target.value)} placeholder="Professor's name" /></label>
      <label>Institution<input style={field} value={institution} onChange={e => setInstitution(e.target.value)} placeholder="Your institution" /></label>
      <label>Research interest<input style={field} value={interest} onChange={e => setInterest(e.target.value)} placeholder="e.g. wireless sensor networks" required /></label>
      <label>Professor's paper (optional)<input style={field} value={paper} onChange={e => setPaper(e.target.value)} placeholder="Publication title" /></label>
      <label style={{ gridColumn: "1 / -1" }}>Purpose<select style={field} value={goal} onChange={e => setGoal(e.target.value)}><option>Discuss potential research opportunities</option><option>Ask about a summer research internship</option><option>Request guidance on a research topic</option><option>Ask about joining a laboratory</option></select></label>
      <button style={primary}>Generate email draft</button>
    </form>
    {draft && <div style={{ marginTop: 18 }}><h3>Email draft</h3><textarea style={{ ...field, minHeight: 270, lineHeight: 1.6 }} value={draft} onChange={e => setDraft(e.target.value)} /><button style={{ ...primary, marginTop: 10 }} onClick={() => navigator.clipboard?.writeText(draft)}>Copy email</button></div>}
    <p style={muted}>Draft generation uses a structured template in this MVP; it does not send email or claim to use an AI model.</p>
  </section>;
}

export function ApplicationTracker() {
  const [items, setItems] = useState(() => readList("researchoir_applications_v1"));
  const [title, setTitle] = useState(""); const [organization, setOrganization] = useState(""); const [deadline, setDeadline] = useState(""); const [status, setStatus] = useState("Interested");
  const statuses = ["Interested", "Prepared", "Applied", "Interview", "Selected"];
  const save = next => { setItems(next); writeList("researchoir_applications_v1", next); };
  function add(event) { event.preventDefault(); if (!title.trim()) return; save([{ id: crypto.randomUUID?.() || String(Date.now()), title: title.trim(), organization: organization.trim(), deadline, status, createdAt: new Date().toISOString() }, ...items]); setTitle(""); setOrganization(""); setDeadline(""); setStatus("Interested"); }
  const counts = useMemo(() => Object.fromEntries(statuses.map(s => [s, items.filter(i => i.status === s).length])), [items]);
  return <section style={panel}>
    <div style={{ color: "#93c5fd", fontSize: 11, letterSpacing: 1.5, fontWeight: 700 }}>ADDED FEATURE · OPPORTUNITY MANAGEMENT</div>
    <h2 style={{ margin: "8px 0" }}>Research Application Tracker</h2>
    <p style={muted}>Keep research internships, scholarships, laboratory applications and academic opportunities in one place.</p>
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(105px,1fr))", gap: 8, margin: "16px 0" }}>{statuses.map(s => <div key={s} style={{ background: "#0b1425", border: "1px solid #293a54", borderRadius: 9, padding: 11 }}><strong style={{ fontSize: 20 }}>{counts[s]}</strong><div style={muted}>{s}</div></div>)}</div>
    <form onSubmit={add} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 11 }}>
      <input style={field} value={title} onChange={e => setTitle(e.target.value)} placeholder="Opportunity / programme name" required />
      <input style={field} value={organization} onChange={e => setOrganization(e.target.value)} placeholder="University / laboratory" />
      <input style={field} type="date" value={deadline} onChange={e => setDeadline(e.target.value)} />
      <select style={field} value={status} onChange={e => setStatus(e.target.value)}>{statuses.map(s => <option key={s}>{s}</option>)}</select>
      <button style={primary}>Add application</button>
    </form>
    <div style={{ marginTop: 18 }}>{items.length === 0 ? <p style={muted}>No applications yet. Add your first opportunity above.</p> : items.map(item => <article key={item.id} style={{ display: "grid", gridTemplateColumns: "minmax(160px,1fr) minmax(130px,180px) auto", gap: 10, alignItems: "center", padding: "13px 0", borderTop: "1px solid #293a54" }}><div><strong>{item.title}</strong><div style={muted}>{item.organization || "Organization not specified"}{item.deadline ? ` · Deadline ${item.deadline}` : ""}</div></div><select aria-label={`Status for ${item.title}`} style={field} value={item.status} onChange={e => save(items.map(row => row.id === item.id ? { ...row, status: e.target.value } : row))}>{statuses.map(s => <option key={s}>{s}</option>)}</select><button type="button" onClick={() => save(items.filter(row => row.id !== item.id))} style={{ ...primary, background: "#7f1d1d" }}>Remove</button></article>)}</div>
    <p style={muted}>This submission MVP stores tracker entries in this browser using local storage. Entries are not yet synced across devices or accounts.</p>
  </section>;
}
