import { useState } from "react";
import { Area, AreaChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ServerCog } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { simulateScaling } from "../services/api";

const initialForm = { minimumInstances: 1, maximumInstances: 8, initialInstances: 2, trafficMultiplier: 1 };

export default function ScalingSimulator({ onResult }) {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: Number(value) }));
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await simulateScaling(form);
      setResult(data);
      onResult("scaling", data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHeader eyebrow="Elasticity simulation" title="24-Hour Auto-Scaling Simulator" description="Explore CPU utilization, incoming traffic, instance changes, and fictional infrastructure cost." />
      <div className="notice"><strong>Simulation only:</strong> This does not create real cloud instances.</div>
      <form className="panel simulator-controls" onSubmit={submit}>
        {[
          ["minimumInstances", "Minimum instances"],
          ["maximumInstances", "Maximum instances"],
          ["initialInstances", "Initial instances"],
          ["trafficMultiplier", "Traffic multiplier"],
        ].map(([field, label]) => (
          <label key={field}>{label}<input type="number" min={field === "trafficMultiplier" ? "0.1" : "1"} step={field === "trafficMultiplier" ? "0.1" : "1"} value={form[field]} onChange={(e) => update(field, e.target.value)} /></label>
        ))}
        <button className="primary-button" disabled={loading}>{loading ? "Simulating..." : "Run 24-hour simulation"} <ServerCog size={17} /></button>
      </form>
      {error && <p className="error-message">{error}</p>}

      {result && (
        <>
          <section className="metric-grid small">
            <article className="metric-card"><div><span>Current instances</span><strong>{result.currentInstances}</strong></div></article>
            <article className="metric-card"><div><span>Average CPU</span><strong>{result.averageCpu}%</strong></div></article>
            <article className="metric-card"><div><span>Peak CPU</span><strong>{result.peakCpu}%</strong></div></article>
            <article className="metric-card"><div><span>Infrastructure cost</span><strong>${result.infrastructureCost}</strong></div></article>
          </section>

          <section className="dashboard-grid">
            <article className="panel chart-panel">
              <h2>CPU utilization</h2>
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={result.timeline}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" interval={3} />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="cpu" name="CPU (%)" stroke="#6558d3" fill="#c9c3ff" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>
            <article className="panel chart-panel">
              <h2>Traffic and instances</h2>
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={result.timeline}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="label" interval={3} />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="traffic" name="Traffic" stroke="#2b6de7" />
                    <Line type="monotone" dataKey="instances" name="Instances" stroke="#f59e0b" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </article>
          </section>

          <section className="panel timeline-panel">
            <h2>Scaling event timeline</h2>
            {result.events.length ? result.events.map((event, index) => (
              <div className="timeline-event" key={`${event.hour}-${index}`}>
                <span>{String(event.hour).padStart(2, "0")}:00</span>
                <strong>{event.action === "scale-up" ? "Scale up" : "Scale down"}</strong>
                <p>CPU {event.cpu}% · Instances {event.instances}</p>
              </div>
            )) : <div className="empty-state">No scaling threshold was crossed during this simulation.</div>}
          </section>
        </>
      )}
    </div>
  );
}
