import Link from "next/link";
import { ArrowUpRight, BarChart3, CheckCircle2, CloudUpload, Layers3, ShieldCheck, Sparkles } from "lucide-react";

const services = [
  ["Search Engine Optimization", "Technical SEO, on-page optimization and sustainable organic growth."],
  ["Social Media Marketing", "Content planning, community growth and social media management."],
  ["Google & Meta Ads", "Campaign strategy, conversion tracking and performance optimization."],
  ["Content Strategy", "Research-led content systems built around your business goals."],
  ["Website Design & Development", "Fast, responsive websites designed to turn visitors into leads."]
];

const steps = ["Discovery & brief", "Strategy & quotation", "Work in progress", "Review & revisions", "Completed & delivered"];

export default function Home() {
  return <main>
    <nav className="nav wrap">
      <Link href="/" className="brand"><span className="brand-mark">FJ</span><span>Freelancer <b>Jakaria</b></span></Link>
      <div className="navlinks"><a href="#services">Services</a><a href="#process">Process</a><a href="#workspace">Client workspace</a><a href="#contact">Contact</a></div>
      <Link className="btn btn-small" href="/login">Client Login <ArrowUpRight size={16}/></Link>
    </nav>

    <section className="hero wrap">
      <div className="hero-copy">
        <div className="eyebrow"><Sparkles size={15}/> INDEPENDENT EXPERTISE. AGENCY-LEVEL DELIVERY.</div>
        <h1>Digital growth,<br/><span>beautifully managed.</span></h1>
        <p className="lead">A complete digital marketing partner for businesses that want clear strategy, measurable execution and a transparent project experience.</p>
        <div className="actions"><a className="btn" href="#contact">Start a project <ArrowUpRight size={17}/></a><a className="btn btn-ghost" href="#services">Explore services</a></div>
        <div className="trust"><span><CheckCircle2 size={16}/> Clear project milestones</span><span><CheckCircle2 size={16}/> Dedicated client workspace</span></div>
      </div>
      <div className="hero-art" aria-label="Abstract digital growth illustration">
        <div className="orb orb-a"></div><div className="orb orb-b"></div>
        <div className="float-card stat-card"><span className="mini-label">PROJECT CONTROL</span><strong>One clear view.</strong><div className="progress"><i/></div><small>Brief → delivery → results</small></div>
        <div className="float-card growth-card"><BarChart3/><div><b>Growth focused</b><small>Strategy + execution</small></div></div>
        <div className="float-card shield-card"><ShieldCheck/><span>Transparent workflow</span></div>
      </div>
    </section>

    <section className="stats wrap">
      <div><strong>01</strong><span>Independent specialist</span></div>
      <div><strong>05</strong><span>Core service categories</span></div>
      <div><strong>24/7</strong><span>Client portal access</span></div>
      <p>Business performance metrics will appear here once verified project data is connected.</p>
    </section>

    <section className="section wrap" id="services">
      <div className="section-head"><div><div className="eyebrow">WHAT WE DO</div><h2>One partner. Multiple growth channels.</h2></div><p>Choose a service or combine channels into a coordinated digital growth plan.</p></div>
      <div className="service-grid">{services.map(([name, desc], i) => <article className="service" key={name}><div className={`service-icon tone-${i}`}><Layers3/></div><h3>{name}</h3><p>{desc}</p><a href="#contact">Discuss this service <ArrowUpRight size={15}/></a></article>)}</div>
    </section>

    <section className="process-section" id="process"><div className="wrap section">
      <div className="eyebrow">A TRANSPARENT PROCESS</div><h2>Know what happens next.</h2>
      <p className="section-intro">Every project moves through clear milestones. Your client workspace is the single place to follow progress, review files and receive updates.</p>
      <div className="journey">{steps.map((s, i) => <div className="journey-step" key={s}><span>{String(i+1).padStart(2,"0")}</span><b>{s}</b></div>)}</div>
    </div></section>

    <section className="section wrap" id="workspace">
      <div className="workspace-card"><div className="workspace-copy"><div className="eyebrow">YOUR DIGITAL WORKROOM</div><h2>Everything for your project, in one place.</h2><p>Sign in to submit a brief, track milestones, exchange project files, review updates and see payment records. Completion certificates can be issued after an administrator marks a project complete.</p><Link className="btn" href="/login">Open client workspace <ArrowUpRight size={16}/></Link></div>
      <div className="workspace-features"><div><CloudUpload/><b>File exchange</b><small>Upload briefs and download deliverables.</small></div><div><BarChart3/><b>Project timeline</b><small>See current status and next milestone.</small></div><div><CheckCircle2/><b>Completion record</b><small>Access your project completion certificate.</small></div></div></div>
    </section>

    <section className="section wrap contact" id="contact"><div><div className="eyebrow">LET’S BUILD MOMENTUM</div><h2>Have a project in mind?</h2><p>Share your goals and requirements. We’ll review the brief and follow up with the next steps.</p></div><Link className="btn" href="/login">Start with the client portal <ArrowUpRight size={16}/></Link></section>
    <footer className="footer"><div className="wrap footer-inner"><Link href="/" className="brand"><span className="brand-mark">FJ</span><span>Freelancer <b>Jakaria</b></span></Link><span>© {new Date().getFullYear()} Freelancer Jakaria. All rights reserved.</span><span>Digital marketing • Strategy • Delivery</span></div></footer>
  </main>;
}