import { useState } from "react";
import { CloudCog } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { recommendDeploymentModel } from "../services/api";

const initialForm = { budget: "medium", security: "medium", sensitivity: "medium", scalability: "high", organization: "single" };

export default function DeploymentAdvisor({ onResult }) {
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
      const data = await recommendDeploymentModel(form);
      setResult(data);
      onResult("deployment", data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <PageHeader eyebrow="Deployment engine" title="Deployment Model Advisor" description="Compare public, private, hybrid, and community cloud deployment choices." />
      <div className="two-column">
        <form className="panel form-panel" onSubmit={submit}>
          <h2>Describe your organization</h2>
          {[
            ["budget", "Budget", [["low", "Low"], ["medium", "Medium"], ["high", "High"]]],
            ["security", "Security requirement", [["low", "Low"], ["medium", "Medium"], ["high", "High"]]],
            ["sensitivity", "Data sensitivity", [["low", "Low"], ["medium", "Medium"], ["high", "High"]]],
            ["scalability", "Scalability requirement", [["low", "Low"], ["medium", "Medium"], ["high", "High"]]],
            ["organization", "Organization type", [["single", "Single organization"], ["community", "Shared community"]]],
          ].map(([field, label, options]) => (
            <label key={field}>{label}<select value={form[field]} onChange={(e) => update(field, e.target.value)}>{options.map(([value, text]) => <option value={value} key={value}>{text}</option>)}</select></label>
          ))}
          <button className="primary-button" disabled={loading}>{loading ? "Analyzing..." : "Recommend deployment"} <CloudCog size={17} /></button>
          {error && <p className="error-message">{error}</p>}
        </form>
        <aside className="panel result-panel">
          <span className="eyebrow">Recommendation</span>
          {result ? (
            <>
              <div className="result-badge">{result.recommendedModel}</div>
              <h2>Why this deployment?</h2>
              <p>{result.explanation}</p>
              <div className="deployment-list">
                {["Public Cloud", "Private Cloud", "Hybrid Cloud", "Community Cloud"].map((item) => (
                  <div className={result.recommendedModel === item ? "selected" : ""} key={item}>{item}</div>
                ))}
              </div>
            </>
          ) : <div className="empty-state">Complete the form to receive a deployment recommendation.</div>}
        </aside>
      </div>
    </div>
  );
}
