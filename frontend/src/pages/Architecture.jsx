import { Cloud, Database, Monitor, Server, Sparkles } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Architecture() {
  return (
    <div>
      <PageHeader eyebrow="System design" title="CloudWise Architecture" description="A simple full-stack architecture designed for a beginner-friendly hackathon project." />
      <section className="architecture-diagram">
        <div className="architecture-node"><Monitor /><strong>React Frontend</strong><span>Pages, forms, charts, dashboard</span></div>
        <div className="arrow">REST API / JSON</div>
        <div className="architecture-node"><Server /><strong>Express Backend</strong><span>Validation, controllers, routes</span></div>
        <div className="arrow">Engine calls</div>
        <div className="engine-group">
          <div><Sparkles /><strong>Recommendation Engine</strong></div>
          <div><Cloud /><strong>Cost Engine</strong></div>
          <div><Server /><strong>Scaling Engine</strong></div>
        </div>
        <div className="arrow">Optional persistence</div>
        <div className="architecture-node"><Database /><strong>MongoDB Atlas</strong><span>Saved activity records</span></div>
      </section>
      <section className="panel architecture-text">
        <h2>How data moves</h2>
        <ol>
          <li>The React frontend collects user input.</li>
          <li>The frontend sends JSON to an Express REST API.</li>
          <li>The backend validates the input and calls the correct engine.</li>
          <li>The engine calculates a result and returns JSON.</li>
          <li>MongoDB stores activity only when the Atlas connection is available.</li>
          <li>Recharts displays the result as cards, tables, and interactive graphs.</li>
        </ol>
      </section>
    </div>
  );
}
