import { useState } from "react";
import {
  Search,
  Menu,
  X,
  Microscope,
  ChevronDown,
  LogOut,
  House,
  Compass,
  BookOpen,
  Mail,
  UserRound,
  Network,
  GraduationCap,
  BookmarkCheck,
  Target,
  ClipboardList,
} from "lucide-react";

const primaryLinks = [
  { id: "home", name: "Home", icon: House },
  { id: "discovery", name: "Discover", icon: Compass },
  { id: "papers", name: "Research Explorer", icon: BookOpen },
  { id: "professors", name: "Professors", icon: GraduationCap },
  { id: "outreach", name: "Outreach", icon: Mail },
];

const moreLinks = [
  { id: "profile", name: "Student Profile", icon: UserRound },
  { id: "interdisciplinary", name: "Interdisciplinary Explorer", icon: Network },
  { id: "saved-researchers", name: "Saved Researchers", icon: BookmarkCheck },
  { id: "compatibility", name: "Research Compatibility", icon: Target },
  { id: "tracker", name: "Application Tracker", icon: ClipboardList },
];

export default function Navbar({
  title,
  activePage,
  navigate,
  search,
  setSearch,
  onMenu,
  mobileOpen,
  onLogout,
  userEmail,
}) {
  const [moreOpen, setMoreOpen] = useState(false);

  const initial = userEmail?.charAt(0)?.toUpperCase() || "S";

  const handleNavigate = (id) => {
    navigate(id);
    setMoreOpen(false);
  };

  const isMoreActive = moreLinks.some((item) => item.id === activePage);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button
          type="button"
          className="mobile-menu-button"
          onClick={onMenu}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <button
          type="button"
          className="topbar-brand"
          onClick={() => handleNavigate("home")}
          aria-label="Researchoir home"
        >
          <span className="topbar-brand-mark">
            <Microscope size={23} />
          </span>

          <span className="topbar-brand-name">
            Resear<span>choir</span>
            <small>YOUR RESEARCH NAVIGATOR</small>
          </span>
        </button>

        <nav className={`topbar-navigation ${mobileOpen ? "topbar-navigation-open" : ""}`}>
          {primaryLinks.map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.id}
                className={`topbar-nav-link ${activePage === item.id ? "active" : ""}`}
                onClick={() => handleNavigate(item.id)}
              >
                <Icon size={16} />
                <span>{item.name}</span>
              </button>
            );
          })}

          <div className="topbar-more-wrap">
            <button
              type="button"
              className={`topbar-nav-link topbar-more-button ${isMoreActive ? "active" : ""}`}
              onClick={() => setMoreOpen((previous) => !previous)}
              aria-expanded={moreOpen}
            >
              <span>More</span>
              <ChevronDown size={15} />
            </button>

            {moreOpen && (
              <div className="topbar-more-menu">
                {moreLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      className={activePage === item.id ? "active" : ""}
                      onClick={() => handleNavigate(item.id)}
                    >
                      <Icon size={17} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="topbar-actions">
          <label className="global-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search research..."
              aria-label="Search research"
            />
          </label>

          <span className="topbar-current-title">{title}</span>

          <div className="topbar-avatar" title={userEmail || "Student"}>
            {initial}
          </div>

          <button
            type="button"
            className="topbar-logout"
            onClick={onLogout}
            aria-label="Logout"
            title="Logout"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-navigation-panel">
          {[...primaryLinks, ...moreLinks].map((item) => {
            const Icon = item.icon;

            return (
              <button
                type="button"
                key={item.id}
                className={activePage === item.id ? "active" : ""}
                onClick={() => handleNavigate(item.id)}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}