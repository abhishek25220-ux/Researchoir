
const GUEST_STORAGE_KEY = "researchoir_guest_demo_v1";

// Illustrative demo student profile. This is not a registered user.
export const guestProfile = {
  full_name: "Asha Sharma",
  university: "Demo University",
  degree: "B.Tech",
  department: "Mechanical Engineering",
  academic_year: "First Year",
  bio: "Interested in sustainable technology, drones, artificial intelligence and interdisciplinary research.",
};

// Separate demo interests. Guest edits will be stored only in this browser.
export const guestInitialInterests = [
  {
    id: "guest-interest-1",
    interest_name: "Artificial Intelligence",
    proficiency_level: "Beginner",
  },
  {
    id: "guest-interest-2",
    interest_name: "Robotics",
    proficiency_level: "Beginner",
  },
  {
    id: "guest-interest-3",
    interest_name: "Sustainable Technology",
    proficiency_level: "Intermediate",
  },
  {
    id: "guest-interest-4",
    interest_name: "Wireless Sensor Networks",
    proficiency_level: "Beginner",
  },
];

export const guestPapers = [
  {
    id: "guest-paper-1",
    title: "Energy-Efficient Routing in Wireless Sensor Networks",
    authors: "Illustrative Demo Publication",
    abstract:
      "An example research paper record used to demonstrate how research topics and publications contribute to a student's research profile.",
    research_domain: "Wireless Sensor Networks",
    year: "2024",
    paper_url: "",
  },
  {
    id: "guest-paper-2",
    title: "Machine Learning Approaches for Sustainable Systems",
    authors: "Illustrative Demo Publication",
    abstract:
      "An example publication exploring the use of machine learning methods in sustainable engineering systems.",
    research_domain: "Artificial Intelligence",
    year: "2023",
    paper_url: "",
  },
];

export const guestInitialSavedResearchers = [
  {
    id: "guest-researcher-1",
    openalex_id: "demo-openalex-001",
    full_name: "Dr. Demo Researcher",
    primary_institution: "Illustrative Demo Institution",
    created_at: "2026-01-01T00:00:00.000Z",
  },
];

function readGuestStore() {
  try {
    const stored = localStorage.getItem(GUEST_STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

function writeGuestStore(updates) {
  try {
    const current = readGuestStore();

    localStorage.setItem(
      GUEST_STORAGE_KEY,
      JSON.stringify({
        ...current,
        ...updates,
      }),
    );

    return true;
  } catch (error) {
    console.error("Could not save guest demo data:", error);
    return false;
  }
}

export function getGuestInterests() {
  const store = readGuestStore();
  return Array.isArray(store.interests)
    ? store.interests
    : guestInitialInterests;
}

export function saveGuestInterests(interests) {
  return writeGuestStore({ interests });
}

export function getGuestSavedResearchers() {
  const store = readGuestStore();

  return Array.isArray(store.savedResearchers)
    ? store.savedResearchers
    : guestInitialSavedResearchers;
}

export function saveGuestSavedResearchers(researchers) {
  return writeGuestStore({ savedResearchers: researchers });
}

export function getGuestProfile() {
  return guestProfile;
}

export function getGuestPapers() {
  const store = readGuestStore();

  return Array.isArray(store.papers)
    ? store.papers
    : guestPapers;
}

export function saveGuestPapers(papers) {
  return writeGuestStore({ papers });
}