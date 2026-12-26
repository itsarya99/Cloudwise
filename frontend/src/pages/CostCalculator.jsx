import { useState } from "react";
import { BarChart, Bar, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Calculator } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { calculateCost } from "../services/api";

const initialForm = { vmCount: 2, vmHours: 730, storageGb: 100, transferGb: 50, databaseUnits: 1 };

export default function CostCalculator({ onResult }) {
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
      const data = await calculateCost(form);
      setResult(data);
      onResult("cost", data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  const chartData = result
    ? Object.entries(result.basic.breakdown).map(([name, value]) => ({
        name: name === "virtualMachines" ? "Virtual machines" : name === "dataTransfer" ? "Data transfer" : name.charAt(0).toUpperCase() + name.slice(1),
        cost: value,
      }))
    : [];

  return (
    <div>
      <PageHeader eyebrow="Fictional pricing" title="ABES Cloud Cost Calculator" description="Estimate monthly costs using clearly labeled educational rates." />
      <div className="notice"><strong>Educational use only:</strong> These rates are fictional and are not actual ABES or commercial cloud prices.</div>
      <div className="cost-layout">
        <form className="panel form-panel" onSubmit={submit}>
          <h2>Resource inputs</h2>
          {[
            ["vmCount", "Virtual machine count"],
            ["vmHours", "VM hours per month"],
            ["storageGb", "Storage (GB/month)"],
            ["transferGb", "Data transfer (GB)"],
            ["databaseUnits", "Database units"],
          ].map(([field, label]) => (
            <label key={field}>{label}<input type="number" min="0" step="1" value={form[field]} onChange={(e) => update(field, e.target.value)} /></label>
          ))}
          <button className="primary-button" disabled={loading}>{loading ? "Calculating..." : "Calculate monthly cost"} <Calculator size={17} /></button>
          {error && <p className="error-message">{error}</p>}
        </form>

        <section className="panel chart-panel">
          {result ? (
            <>
              <div className="cost-total"><span>Basic configuration</span><strong>${result.basic.totalMonthlyCost.toFixed(2)}<small>/month</small></strong></div>
              <div className="comparison-row">
                <div><span>Basic</span><strong>${result.basic.totalMonthlyCost.toFixed(2)}</strong></div>
                <div><span>Scalable</span><strong>${result.scalable.totalMonthlyCost.toFixed(2)}</strong></div>
                <div><span>Difference</span><strong>+${result.difference.toFixed(2)}</strong></div>
              </div>
              <div className="chart-box">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(value) => `$${value}`} />
                    <Legend />
                    <Bar dataKey="cost" name="Cost ($)" fill="#6558d3" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          ) : <div className="empty-state">Enter resource values to see a cost breakdown and configuration comparison.</div>}
        </section>
      </div>
    </div>
  );
}
