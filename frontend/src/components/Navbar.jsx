
import {
  Search,
  Bell,
  Menu,
  Command,
  LogOut
} from "lucide-react";

export default function Navbar({
  title,
  search,
  setSearch,
  onMenu,
  onLogout,
  userEmail
}) {
  const initial = userEmail?.charAt(0)?.toUpperCase() || "S";

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="mobile-menu-button" onClick={onMenu}>
          <Menu size={22} />
        </button>

        <div>
          <div className="breadcrumb">WORKSPACE / RESEARCHOIR</div>
          <h2>{title}</h2>
        </div>
      </div>

      <div className="topbar-right">
        <div className="global-search">
          <Search size={17} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search research, papers, professors..."
          />
          <span><Command size={11} /> K</span>
        </div>

        <button className="notification-button" aria-label="Notifications">
          <Bell size={19} />
          <i />
        </button>

        <div className="topbar-avatar" title={userEmail || "Student"}>
          {initial}
        </div>

        <button
          type="button"
          className="notification-button"
          onClick={onLogout}
          aria-label="Logout"
          title="Logout"
        >
          <LogOut size={19} />
        </button>
      </div>
    </header>
  );
}
