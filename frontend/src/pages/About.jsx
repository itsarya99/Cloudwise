import { GraduationCap, Heart, ShieldCheck } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function About() {
  return (
    <div>
      <PageHeader eyebrow="Project information" title="About CloudWise" description="A second-year B.Tech CSE hackathon project for learning cloud computing fundamentals." />
      <section className="about-grid">
        <article className="panel"><GraduationCap /><h2>Learning objective</h2><p>CloudWise demonstrates IaaS, PaaS, SaaS, deployment models, cloud economics, elasticity, scalability, and resource utilization.</p></article>
        <article className="panel"><ShieldCheck /><h2>Educational disclaimer</h2><p>All rates and scaling behavior are fictional simulations. CloudWise does not provision real cloud resources or use actual commercial pricing.</p></article>
        <article className="panel"><Heart /><h2>Built for students</h2><p>The project uses simple JavaScript functions, clear REST APIs, and modular files so it is easy to explain during a viva.</p></article>
      </section>
      <section className="panel about-note">
        <h2>AI tools declaration</h2>
        <p>AI-assisted tools were used to help design, generate, and review code. All generated logic should be understood and tested by the student before submission.</p>
      </section>
    </div>
  );
}
