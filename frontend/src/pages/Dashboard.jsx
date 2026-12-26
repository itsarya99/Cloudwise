import { useEffect, useState } from "react";
import {
  Activity,
  Cloud,
  Cpu,
  DollarSign,
  Server,
  ShieldCheck,
} from "lucide-react";
import { getHealth } from "../services/api";
import PageHeader from "../components/PageHeader";

export default function Dashboard({ results }) {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    getHealth()
      .then(setHealth)
      .catch(() => setHealth({ status: "offline" }));
  }, []);

  const cards = [
    {
      label: "Service model",
      value: results.service?.recommendedModel || "Not recommended",
      icon: Cloud,
      tone: "purple",
    },
    {
      label: "Deployment model",
      value: results.deployment?.recommendedModel || "Not recommended",
      icon: ShieldCheck,
      tone: "blue",
    },
    {
      label: "Monthly estimate",
      value: results.cost
        ? `$${results.cost.basic.totalMonthlyCost.toFixed(2)}`
        : "Not calculated",
      icon: DollarSign,
      tone: "green",
    },
    {
      label: "Current instances",
      value: results.scaling?.currentInstances ?? "Not simulated",
      icon: Server,
      tone: "orange",
    },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Overview"
        title="CloudWise Dashboard"
        description="Understand cloud choices, estimate costs, and explore elasticity in one place."
      />

      <div className="status-row">
        <span className={`status-pill ${health?.status === "ok" ? "online" : "offline"}`}>
          <Activity size={15} />
          Backend: {health?.status === "ok" ? "Connected" : "Checking"}
        </span>
        <span className="status-pill">
          Database: {health?.database || "Checking"}
        </span>
      </div>

      <section className="metric-grid">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <article className="metric-card" key={card.label}>
              <div className={`metric-icon ${card.tone}`}><Icon size={22} /></div>
              <div>
                <span>{card.label}</span>
                <strong>{card.value}</strong>
              </div>
            </article>
          );
        })}
      </section>

      <section className="dashboard-grid">
        <article className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Live simulation</span>
              <h2>Scaling summary</h2>
            </div>
            <Cpu size={22} />
          </div>
          {results.scaling ? (
            <div className="summary-list">
              <div><span>Average CPU</span><strong>{results.scaling.averageCpu}%</strong></div>
              <div><span>Peak CPU</span><strong>{results.scaling.peakCpu}%</strong></div>
              <div><span>Scaling events</span><strong>{results.scaling.events.length}</strong></div>
              <div><span>Infrastructure cost</span><strong>${results.scaling.infrastructureCost}</strong></div>
            </div>
          ) : (
            <div className="empty-state">Run the auto-scaling simulator to see live results.</div>
          )}
        </article>

        <article className="panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">Quick guide</span>
              <h2>How to use CloudWise</h2>
            </div>
          </div>
          <ol className="guide-list">
            <li><strong>Choose a service model</strong><span>Describe your application and technical needs.</span></li>
            <li><strong>Choose a deployment model</strong><span>Compare public, private, hybrid, or community cloud.</span></li>
            <li><strong>Estimate monthly cost</strong><span>Use fictional ABES Cloud educational rates.</span></li>
            <li><strong>Simulate scaling</strong><span>Explore CPU, traffic, instances, and events.</span></li>
          </ol>
        </article>
      </section>
    </div>
  );
}
