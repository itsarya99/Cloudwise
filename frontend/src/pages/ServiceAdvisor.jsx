import { useState } from "react";
import { Sparkles } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { recommendServiceModel } from "../services/api";

const initialForm = {
  applicationType: "custom",
  users: "500",
  budget: "medium",
  expertise: "medium",
  control: "medium",
  maintenance: "medium",
  security: "medium",
};

export default function ServiceAdvisor({ onResult }) {
  const [form, setForm] = useState(initialForm);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await recommendServiceModel(form);
      setResult(data);
      onResult("service", data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHeader eyebrow="Recommendation engine" title="Service Model Advisor" description="Choose IaaS, PaaS, or SaaS based on control, expertise, maintenance, and security." />
      <div className="two-column">
        <form className="panel form-panel" onSubmit={submit}>
          <h2>Describe your application</h2>
          <label>Application type<select value={form.applicationType} onChange={(e) => update("applicationType", e.target.value)}><option value="custom">Custom application</option><option value="website">Website</option><option value="business">Business software</option><option value="data">Data application</option></select></label>
          <label>Expected users<input type="number" min="1" value={form.users} onChange={(e) => update("users", e.target.value)} /></label>
          <label>Budget<select value={form.budget} onChange={(e) => update("budget", e.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
          <label>Technical expertise<select value={form.expertise} onChange={(e) => update("expertise", e.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
          <label>Required control<select value={form.control} onChange={(e) => update("control", e.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
          <label>Maintenance preference<select value={form.maintenance} onChange={(e) => update("maintenance", e.target.value)}><option value="low">I want to manage it</option><option value="medium">Shared management</option><option value="high">Provider manages it</option></select></label>
          <label>Security requirement<select value={form.security} onChange={(e) => update("security", e.target.value)}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label>
          <button className="primary-button" disabled={loading}>{loading ? "Analyzing..." : "Recommend service model"} <Sparkles size={17} /></button>
          {error && <p className="error-message">{error}</p>}
        </form>

        <aside className="panel result-panel">
          <span className="eyebrow">Recommendation</span>
          {result ? (
            <>
              <div className="result-badge">{result.recommendedModel}</div>
              <h2>Why this model?</h2>
              <p>{result.explanation}</p>
              <div className="model-cards">
                <div className={result.recommendedModel === "IaaS" ? "selected" : ""}><strong>IaaS</strong><span>Maximum control</span></div>
                <div className={result.recommendedModel === "PaaS" ? "selected" : ""}><strong>PaaS</strong><span>Balanced management</span></div>
                <div className={result.recommendedModel === "SaaS" ? "selected" : ""}><strong>SaaS</strong><span>Minimum maintenance</span></div>
              </div>
            </>
          ) : (
            <div className="empty-state">Complete the form to receive an explanation.</div>
          )}
        </aside>
      </div>
    </div>
  );
}
