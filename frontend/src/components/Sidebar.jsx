import {
  LayoutDashboard,
  UserRound,
  BrainCircuit,
  Network,
  BookOpen,
  GraduationCap,
  Target,
  Mail,
  ClipboardList,
  Microscope,
  ChevronRight,
  X,
  BookmarkCheck
} from "lucide-react";

const navigation = [
  {
    label: "WORKSPACE",
    items: [
      { id: "home", name: "Dashboard", icon: LayoutDashboard },
      { id: "profile", name: "Student Profile", icon: UserRound }
    ]
  },
  {
    label: "RESEARCH INTELLIGENCE",
    items: [
      { id: "discovery", name: "Research Discovery", icon: BrainCircuit },
      { id: "interdisciplinary", name: "Interdisciplinary Explorer", icon: Network },
      { id: "papers", name: "Research Explorer", icon: BookOpen },
      { id: "professors", name: "Professor Discovery", icon: GraduationCap },
      { id: "saved-researchers", name: "Saved Researchers", icon: BookmarkCheck },
      { id: "compatibility", name: "Compatibility Engine", icon: Target }
    ]
  },
  {
    label: "OPPORTUNITIES",
    items: [
      { id: "outreach", name: "Outreach Copilot", icon: Mail },
      { id: "tracker", name: "Application Tracker", icon: ClipboardList }
    ]
  }
];

export default function Sidebar({
  activePage,
  navigate,
  mobileOpen,
  closeMobile
}) {
  return (
    <>
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={closeMobile} />
      )}

      <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-mark">
            <Microscope size={23} />
          </div>

          <div className="brand-name">
            Resear<span>choir</span>
            <small>YOUR RESEARCH NAVIGATOR</small>
          </div>

          <button className="close-sidebar" onClick={closeMobile}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">S</div>
          <div className="profile-info">
            <strong>Student Workspace</strong>
            <span>Research Explorer</span>
          </div>
          <ChevronRight size={16} />
        </div>

        <div className="sidebar-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-group-label">{group.label}</div>

              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activePage === item.id;

                return (
                  <button
                    key={item.id}
                    className={`sidebar-link ${active ? "active" : ""}`}
                    onClick={() => {
                      navigate(item.id);
                      if (closeMobile) closeMobile();
                    }}
                  >
                    <Icon size={18} />
                    <span>{item.name}</span>
                    {active && <span className="active-indicator" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <div className="help-icon">
              <Microscope size={19} />
            </div>

            <strong>Research starts with curiosity.</strong>
            <p>Discover a direction worth exploring.</p>

            <button onClick={() => navigate("discovery")}>
              Explore research <ChevronRight size={14} />
            </button>
          </div>

          <div className="sidebar-copyright">
            RESEARCH + RESERVOIR
          </div>
        </div>
      </aside>
    </>
  );
}