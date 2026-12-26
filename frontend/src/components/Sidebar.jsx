import {
  BarChart3,
  Cloud,
  CloudCog,
  Info,
  LayoutDashboard,
  Network,
  ServerCog,
  Sparkles,
} from "lucide-react";

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "service", label: "Service Advisor", icon: Sparkles },
  { id: "deployment", label: "Deployment Advisor", icon: CloudCog },
  { id: "cost", label: "Cost Calculator", icon: BarChart3 },
  { id: "scaling", label: "Auto-Scaling", icon: ServerCog },
  { id: "architecture", label: "Architecture", icon: Network },
  { id: "about", label: "About Project", icon: Info },
];

export default function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Cloud size={23} /></div>
        <div>
          <strong>CloudWise</strong>
          <span>Cloud Advisor</span>
        </div>
      </div>

      <nav aria-label="Main navigation">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <button
              className={activePage === item.id ? "nav-item active" : "nav-item"}
              key={item.id}
              onClick={() => onNavigate(item.id)}
              type="button"
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-note">
        <strong>Hackathon Project</strong>
        <span>Educational cloud simulation</span>
      </div>
    </aside>
  );
}
