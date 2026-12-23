import Link from "next/link";
import { ArrowDownToLine, ArrowRight, BriefcaseBusiness, ExternalLink, GraduationCap, MapPin, Sparkles, FileText } from "lucide-react";
import { profile } from "@/lib/portfolio-data";

const resumeProjects = [
  { name:"Autonomous Ops AI", stack:"Next.js · React · TypeScript · NestJS · MySQL / Prisma", detail:"Workflow-automation platform with a visual pipeline canvas, JWT auth, OTP password reset, execution engine, runtime nodes and execution logs.", url:"https://autonomous-4.vercel.app/" },
  { name:"AI Resume Analyzer", stack:"Java · Spring Boot · React · MySQL · Gemini API", detail:"ATS-style analysis application with resume scoring, job-match suggestions, email verification and secure user authentication.", url:"https://resume-iq-itt9.onrender.com/" },
  { name:"Skin Disease Detection System", stack:"Python · PyTorch · Java · Spring Boot · React · MySQL", detail:"Skin-lesion classification with a Spring Boot API gateway, React dashboard, JWT authentication and Python inference microservice; ~92% validation accuracy reported in resume.", url:"https://skin-disease-ist.vercel.app/" }
];
const skillGroups = [
 { label:"Languages", items:["Python","Java","JavaScript"] },
 { label:"Frontend", items:["React.js"] },
 { label:"Backend", items:["Spring Boot","REST APIs"] },
 { label:"Databases", items:["MySQL","MongoDB"] },
 { label:"Tools", items:["Git"] }
];
export default function AboutTab() {
 return (
  <div id="home" className="space-y-14 pb-12">
    <section className="relative isolate overflow-hidden rounded-3xl border border-teal-200/20 bg-gradient-to-br from-teal-300/10 via-slate-950/80 to-amber-200/10 p-6 shadow-2xl shadow-black/25 sm:p-10">
      <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-teal-300/10 blur-3xl" />
      <p className="inline-flex items-center gap-2 rounded-full border border-teal-300/30 bg-teal-300/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-teal-200"><Sparkles size={14}/> Open to software development opportunities</p>
      <h2 className="mt-7 max-w-4xl text-4xl font-black leading-[1.06] tracking-tight text-white sm:text-6xl">Hi, I'm Ibrahim.<br/><span className="text-teal-200">Full Stack Developer.</span></h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">Computer Engineering student in Pune building responsive React experiences, Spring Boot APIs, and database-backed applications. My current resume highlights one internship and three live software projects.</p>
      <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-300"><span className="inline-flex items-center gap-2"><MapPin size={16} className="text-teal-200"/> Pune, India</span><span className="inline-flex items-center gap-2"><GraduationCap size={16} className="text-teal-200"/> B.E. Computer Engineering · NMIET</span></div>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="/Ibrahim_Shaikh.pdf?v=original-cdb2ac4835b9" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-teal-300 px-5 py-3 text-sm font-bold text-slate-950 transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-200"><FileText size={17}/> View Resume</a>
        <a href="/Ibrahim_Shaikh.pdf?v=original-cdb2ac4835b9" download="Ibrahim_Shaikh.pdf" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-1"><ArrowDownToLine size={17}/> Download Resume</a>
        <Link href="#featured-work" className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-1">Explore projects <ArrowRight size={17}/></Link>
      </div>
      <p className="mt-5 text-xs text-slate-400">Resume and project details are provided for recruitment review. Full document available as a PDF.</p>
    </section>
    <section className="grid gap-4 md:grid-cols-3">
      {[["01","Internship listed in current CV"],["03","Live portfolio projects"],["2027","Engineering graduation"]].map(([number,label])=>(
        <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.055] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200/30"><p className="text-4xl font-black text-teal-200">{number}</p><p className="mt-2 text-sm text-slate-300">{label}</p></div>
      ))}
    </section>
    <section id="featured-work" className="scroll-mt-24 space-y-6">
      <div><p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-200">Selected work</p><h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">Projects from my resume</h2></div>
      <div className="grid gap-5 xl:grid-cols-3">{resumeProjects.map(project=>(
        <article key={project.name} className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.05] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200/30 hover:bg-white/[0.08]">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-200">{project.stack}</p>
          <h3 className="mt-4 text-xl font-bold text-white">{project.name}</h3><p className="mt-3 flex-1 text-sm leading-7 text-slate-300">{project.detail}</p>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-200 hover:text-teal-100">Open live demo <ExternalLink size={15}/></a>
        </article>
      ))}</div>
    </section>
    <section className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-200">Experience</p>
        <h2 className="mt-3 text-2xl font-black text-white">Python Developer Intern</h2>
        <p className="mt-2 flex items-center gap-2 text-sm text-slate-300"><BriefcaseBusiness size={16}/> Wexdi Software Services Pvt. Ltd. · Remote (Hyderabad)</p>
        <p className="mt-1 text-sm text-amber-200">March 2025 – April 2025</p>
        <p className="mt-5 text-sm leading-7 text-slate-300">Built Python/MySQL backend features for a law-firm client portal, including testimonials management, contact and inquiry forms, and admin content controls. Developed automation scripts and optimized backend queries and data-handling logic, as described in the uploaded resume.</p>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.045] p-6 sm:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-teal-200">Technical toolkit</p>
        <h2 className="mt-3 text-2xl font-black text-white">Skills</h2>
        <div className="mt-5 space-y-4">{skillGroups.map(group=><div key={group.label}><p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">{group.label}</p><div className="flex flex-wrap gap-2">{group.items.map(item=><span key={item} className="rounded-lg border border-white/10 bg-white/[0.065] px-3 py-1.5 text-xs font-medium text-white">{item}</span>)}</div></div>)}</div>
      </div>
    </section>
    <section className="flex flex-col justify-between gap-6 rounded-2xl border border-amber-200/20 bg-amber-200/[0.055] p-6 sm:flex-row sm:items-center sm:p-8">
      <div><p className="text-xs font-bold uppercase tracking-widest text-amber-200">Education & credentials</p><h2 className="mt-2 text-xl font-bold text-white">B.E. Computer Engineering · NMIET, SPPU</h2><p className="mt-2 text-sm text-slate-300">2023–Present · HackerRank Problem Solving (Intermediate) · freeCodeCamp Responsive Web Design</p></div>
      <a href={`mailto:${profile.email}`} className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/15">Contact me <ArrowRight size={16}/></a>
    </section>
  </div>
 );
}
