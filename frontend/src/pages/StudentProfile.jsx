
import { useEffect, useState } from "react";
import {
  UserRound,
  GraduationCap,
  Building2,
  BookOpen,
  CalendarDays,
  Save,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";
import { supabase } from "../supabase";
import { getGuestProfile } from "../data/guestDemoData";

const initialForm = {
  full_name: "",
  university: "",
  degree: "",
  department: "",
  academic_year: "",
  bio: "",
};

const inputStyle = {
  width: "100%",
  padding: "13px 14px",
  borderRadius: "10px",
  border: "1px solid #29364d",
  background: "#111c30",
  color: "#e8eef8",
  fontSize: "14px",
  outline: "none",
  boxSizing: "border-box",
};

const labelStyle = {
  display: "block",
  marginBottom: "9px",
  color: "#cbd5e1",
  fontSize: "13px",
  fontWeight: 600,
};

const fieldStyle = {
  marginBottom: "22px",
};

function Field({ label, icon: Icon, children }) {
  return (
    <div style={fieldStyle}>
      <label style={labelStyle}>
        {Icon && <Icon size={15} style={{ marginRight: 7, verticalAlign: "middle" }} />}
        {label}
      </label>
      {children}
    </div>
  );
}

export default function StudentProfile({ userId, isGuest = false }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadProfile() {
    if (isGuest) {
  setForm(getGuestProfile());
  setError("");
  setMessage("");
  setLoading(false);
  return;
}
    if (!userId) return;

    setLoading(true);
    setError("");
    setMessage("");

    const { data, error: fetchError } = await supabase
      .from("profiles")
      .select("full_name, university, degree, department, academic_year, bio")
      .eq("id", userId)
      .maybeSingle();

    if (fetchError) {
      setError(fetchError.message);
      setLoading(false);
      return;
    }

    if (data) {
      setForm({
        full_name: data.full_name || "",
        university: data.university || "",
        degree: data.degree || "",
        department: data.department || "",
        academic_year: data.academic_year || "",
        bio: data.bio || "",
      });
    }

    setLoading(false);
  }

 useEffect(() => {
  loadProfile();
}, [userId, isGuest]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.full_name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");
  if (isGuest) {
  setMessage("Guest demo profile is view-only. Create an account to save your own profile.");
  setSaving(false);
  return;
}
    const profileData = {
      id: userId,
      full_name: form.full_name.trim(),
      university: form.university.trim(),
      degree: form.degree.trim(),
      department: form.department.trim(),
      academic_year: form.academic_year,
      bio: form.bio.trim(),
      updated_at: new Date().toISOString(),
    };

    const { error: saveError } = await supabase
      .from("profiles")
      .upsert(profileData, { onConflict: "id" });

    if (saveError) {
      setError(saveError.message);
    } else {
      setMessage("Your student profile has been saved successfully.");
    }

    setSaving(false);
  }

  const completedFields = [
    form.full_name,
    form.university,
    form.degree,
    form.department,
    form.academic_year,
    form.bio,
  ].filter((value) => value.trim()).length;

  const completion = Math.round((completedFields / 6) * 100);

  if (loading) {
    return (
      <div style={{ padding: 35, color: "#cbd5e1" }}>
        <RefreshCw size={20} /> Loading your student profile...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 1050, margin: "0 auto", paddingBottom: 35 }}>
      <div style={{ marginBottom: 30 }}>
        <div style={{ color: "#8295b3", fontSize: 11, fontWeight: 700, letterSpacing: 2 }}>
          STUDENT INTELLIGENCE
        </div>

        <h1 style={{ color: "#f1f5f9", fontSize: 30, margin: "10px 0" }}>
          Your Academic Profile
        </h1>

        <p style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.7 }}>
          Manage your academic identity. Your information will help Researchoir
          understand your background and prepare for personalized research matching.
        </p>
      </div>

      <div
        style={{
          background: "#142139",
          border: "1px solid #293953",
          borderRadius: 16,
          padding: 22,
          marginBottom: 25,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: 15 }}>
          <div>
            <div style={{ color: "#e2e8f0", fontWeight: 700 }}>
              Profile completion
            </div>
            <div style={{ color: "#94a3b8", fontSize: 13, marginTop: 6 }}>
              Complete your academic details.
            </div>
          </div>

          <strong style={{ color: "#60a5fa", fontSize: 22 }}>
            {completion}%
          </strong>
        </div>

        <div
          style={{
            height: 8,
            background: "#263650",
            borderRadius: 20,
            marginTop: 17,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${completion}%`,
              background: "#3b82f6",
              borderRadius: 20,
              transition: "width 0.3s",
            }}
          />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          background: "#142139",
          border: "1px solid #293953",
          borderRadius: 16,
          padding: 28,
        }}
      >
        <div style={{ marginBottom: 25 }}>
          <h2 style={{ color: "#f1f5f9", fontSize: 19, margin: 0 }}>
            <UserRound size={19} style={{ marginRight: 9, verticalAlign: "middle" }} />
            Personal and Academic Information
          </h2>

          <p style={{ color: "#94a3b8", fontSize: 13 }}>
            Keep your academic information accurate and up to date.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: "0 22px",
          }}
        >
          <Field label="Full name" icon={UserRound}>
            <input
              style={inputStyle}
              name="full_name"
              value={form.full_name}
              onChange={handleChange}
              placeholder="Enter your full name"
              required
            />
          </Field>

          <Field label="University / Institution" icon={Building2}>
            <input
              style={inputStyle}
              name="university"
              value={form.university}
              onChange={handleChange}
              placeholder="Enter your university"
            />
          </Field>

          <Field label="Degree / Program" icon={GraduationCap}>
            <input
              style={inputStyle}
              name="degree"
              value={form.degree}
              onChange={handleChange}
              placeholder="e.g. B.Tech"
            />
          </Field>

          <Field label="Department / Branch" icon={BookOpen}>
            <input
              style={inputStyle}
              name="department"
              value={form.department}
              onChange={handleChange}
              placeholder="e.g. Computer Science"
            />
          </Field>

          <Field label="Current academic year" icon={CalendarDays}>
            <select
              style={inputStyle}
              name="academic_year"
              value={form.academic_year}
              onChange={handleChange}
            >
              <option value="">Select academic year</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
              <option value="5th Year">5th Year</option>
              <option value="Postgraduate">Postgraduate</option>
              <option value="PhD">PhD</option>
              <option value="Other">Other</option>
            </select>
          </Field>
        </div>

        <Field label="Academic bio" icon={FileText}>
          <textarea
            style={{
              ...inputStyle,
              minHeight: 125,
              resize: "vertical",
              lineHeight: 1.6,
            }}
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Describe your academic background, technical interests, projects and research goals..."
          />
        </Field>

        {error && (
          <div
            style={{
              background: "#3a1e2a",
              color: "#fca5a5",
              padding: 13,
              borderRadius: 9,
              marginBottom: 18,
              fontSize: 13,
            }}
          >
            <AlertCircle size={16} style={{ marginRight: 7, verticalAlign: "middle" }} />
            {error}
          </div>
        )}

        {message && (
          <div
            style={{
              background: "#15372e",
              color: "#86efac",
              padding: 13,
              borderRadius: 9,
              marginBottom: 18,
              fontSize: 13,
            }}
          >
            <CheckCircle2 size={16} style={{ marginRight: 7, verticalAlign: "middle" }} />
            {message}
          </div>
        )}

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button
            type="submit"
            disabled={saving}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 9,
              background: "#2563eb",
              color: "white",
              border: 0,
              borderRadius: 9,
              padding: "13px 21px",
              fontWeight: 700,
              cursor: saving ? "wait" : "pointer",
              opacity: saving ? 0.7 : 1,
            }}
          >
            <Save size={17} />
            {saving ? "Saving..." : "Save Profile"}
          </button>

          <button
            type="button"
            onClick={loadProfile}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "transparent",
              color: "#cbd5e1",
              border: "1px solid #42516a",
              borderRadius: 9,
              padding: "13px 18px",
              cursor: "pointer",
            }}
          >
            <RefreshCw size={16} />
            Reload Saved Data
          </button>
        </div>
      </form>
    </div>
  );
}
