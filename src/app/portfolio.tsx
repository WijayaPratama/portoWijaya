"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, ChevronDown, Download, Mail, Menu, X } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import portrait from "../../public/wijaya-pratama.jpg";
import { achievements, courses, projects, publications } from "./portfolio-data";
import "./portfolio.css";

const email = "pratamawijaya549@gmail.com";
const github = "https://github.com/WijayaPratama";
const linkedin = "https://www.linkedin.com/in/wijaya-pratama-702068200/";
const skills = [
  { title: "Full-stack development", detail: "I build web apps that take a workflow from submission to completion, with authentication, role-based access, and dashboards. For AdminFlow, I use Prisma with PostgreSQL hosted on Neon.", tools: "Next.js · TypeScript · Prisma · PostgreSQL (Neon)", example: "AdminFlow / SIMPRO" },
  { title: "Data analytics", detail: "I clean and explore datasets, extract skills from unstructured job listings, and present the findings in interactive dashboards. Job Market Intelligence uses PostgreSQL hosted on Supabase.", tools: "Python · Pandas · SQL · Supabase · Recharts", example: "Job Market Intelligence" },
  { title: "Interactive web development", detail: "I built One Phone, One Table, a collection of party games that lets up to 20 people play together using a single phone.", tools: "React · TypeScript · Tailwind CSS · Vite", example: "One Phone, One Table" },
  { title: "Applied AI & Machine Learning", detail: "My research covers multimodal image classification and model interpretability. I also apply AI in web apps, from chatbot integration to text similarity and supervisor recommendations.", tools: "Multimodal deep learning · GhostNetV3 · Grad-CAM · TF-IDF · OpenAI-compatible APIs", example: "IEEE conference papers / SIMPRO / Wijaya AI" },
  { title: "Workflow automation", detail: "I turn repetitive document work into a single web workflow for generating debit notes, cost estimates, and invoices.", tools: "Python · Gradio · OpenPyXL · python-docx", example: "BKI internship" },
];
const summaries = [
  ["One Phone, One Table", projects[0].description],
  ["AdminFlow", "Centralizes internal requests, approvals, and follow-up tasks with role-based access and progress dashboards."],
  ["Job Market Intelligence", "Turns job postings into an interactive dashboard of in-demand roles, skills, and salary patterns."],
  ["SIMPRO", "Manages academic proposals and uses TF-IDF to check title similarity and recommend supervisors."],
  ["Wijaya AI", "A local chatbot with model selection, Markdown responses, and portable conversation history."],
  ["Bento Kopi Telkom Bandung", "A responsive cafe website with a searchable menu, gallery, and direct contact."],
  ["Administrative Document Automation", "Generates debit notes, cost estimates, and invoices from one web app built during an internship at BKI."],
];

function Heading({ title }: { title: string }) {
  return <h2 aria-label={title}><span data-scramble aria-hidden="true">{title}</span></h2>;
}

export default function Portfolio() {
  const root = useRef<HTMLDivElement>(null);
  const revealed = useRef(false);
  const [publicationIndex, setPublicationIndex] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<number | null>(null);
  const [certificateTitle, setCertificateTitle] = useState<string | null>(null);
  const certificateDialog = useRef<HTMLDialogElement>(null);
  const publicationWindow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const viewport = publicationWindow.current!;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = window.setInterval(() => {
        if (reducedMotion.matches || document.hidden || viewport.contains(document.activeElement)) return;
        setPublicationIndex((index) => (index + 1) % publications.length);
      }, 5000);
    }, { threshold: 0.4 });
    observer.observe(viewport);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [publicationIndex]);
  const [navVisible, setNavVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const updateNav = () => setNavVisible(window.scrollY > 48);
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => window.removeEventListener("scroll", updateNav);
  }, []);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin);
    const media = gsap.matchMedia(root.current!);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const identity = root.current!.querySelector<HTMLElement>(".hero-identity")!;
      const split = SplitText.create(identity.querySelectorAll("[data-reveal]"), { type: "words,chars" });
      if (!revealed.current) {
        gsap.from(split.chars, {
          yPercent: 70, opacity: 0, duration: 0.58, stagger: 0.035, ease: "power3.out",
          onComplete: () => { revealed.current = true; },
        });
      }
      const letters = split.chars.map((char) => ({
        char,
        x: gsap.quickTo(char, "x", { duration: 0.45, ease: "power3.out" }),
        y: gsap.quickTo(char, "y", { duration: 0.45, ease: "power3.out" }),
        rotation: gsap.quickTo(char, "rotation", { duration: 0.45, ease: "power3.out" }),
      }));
      const finePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
      const nudge = (event: PointerEvent) => {
        if (!revealed.current || !finePointer.matches || event.pointerType !== "mouse") return;
        const positions = letters.map(({ char }) => char.getBoundingClientRect());
        letters.forEach(({ x, y, rotation }, index) => {
          const bounds = positions[index];
          const dx = bounds.left + bounds.width / 2 - event.clientX;
          const dy = bounds.top + bounds.height / 2 - event.clientY;
          const strength = Math.max(0, 1 - Math.hypot(dx, dy) / 115);
          x(gsap.utils.clamp(-1, 1, dx / 35) * strength * 15);
          y((dy < 0 ? -1 : 1) * strength * 17);
          rotation(gsap.utils.clamp(-1, 1, dx / 34) * strength * 13);
        });
      };
      const reset = () => letters.forEach(({ x, y, rotation }) => {
        x(0);
        y(0);
        rotation(0);
      });
      identity.addEventListener("pointermove", nudge);
      identity.addEventListener("pointerleave", reset);
      identity.addEventListener("pointercancel", reset);
      const headings = Array.from(root.current!.querySelectorAll<HTMLElement>("#contact [data-scramble]"));
      const originals = headings.map((element) => element.textContent!);
      headings.forEach((element, index) => {
        gsap.to(element, {
          duration: 0.46,
          scrambleText: { text: originals[index], chars: "upperCase", revealDelay: 0.06 },
          scrollTrigger: { trigger: element.closest("h2"), start: "top 88%", once: true },
        });
      });
      const reveal = (selector: string, trigger: string, from: gsap.TweenVars) => {
        gsap.from(selector, {
          duration: 0.55,
          ease: "power2.out",
          ...from,
          scrollTrigger: { trigger, start: "top 92%", once: true },
        });
      };
      reveal(".about-copy", "#about", { y: 24, opacity: 0 });
      reveal(".skill-list .skill", ".skill-list", { y: 10, opacity: 0, stagger: 0.08 });
      gsap.utils.toArray<HTMLElement>(".work-card", root.current!).forEach((card) => {
        gsap.from(card, {
          y: 12,
          opacity: 0,
          duration: 0.45,
          ease: "power2.out",
          scrollTrigger: { trigger: card, start: "top 94%", once: true },
        });
      });
      reveal(".achievements li", ".achievements", { x: 14, opacity: 0, stagger: 0.055 });
      reveal(".certificate-grid a", ".certificate-grid", { scale: 0.96, opacity: 0, stagger: 0.075 });
      gsap.to(".hero-backdrop", {
        yPercent: 18, ease: "none",
        scrollTrigger: { trigger: ".portfolio-hero", start: "top top", end: "bottom top", scrub: true },
      });
      return () => {
        identity.removeEventListener("pointermove", nudge);
        identity.removeEventListener("pointerleave", reset);
        identity.removeEventListener("pointercancel", reset);
        split.revert();
        headings.forEach((element, index) => { element.textContent = originals[index]; });
      };
    });


    return () => media.revert();
  }, []);


  return (
    <div className="portfolio" ref={root}>
      <a href="#main" className="skip-link">Skip to content</a>
      <header className="portfolio-header wrap" data-visible={navVisible} inert={!navVisible} onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          menuToggle.current?.focus();
        }
      }}>
        <a href="#main" className="wordmark" onClick={() => setMenuOpen(false)}><span>WP</span> Wijaya Pratama</a>
        <button ref={menuToggle} type="button" className="button outline nav-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-controls="main-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
        <nav id="main-navigation" aria-label="Main navigation" data-open={menuOpen} onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
        }}>
          <a href="#about">About</a>
          <a href="#skills">Expertise</a>
          <a href="#projects">Work</a>
          <a href="#publications">Research</a>
          <a href="#achievements">Achievements</a>
          <a href="#certificates">Certificates</a>
          <a className="mobile-contact" href="#contact">Contact</a>
        </nav>
        <a className="button outline desktop-contact" href="#contact">Contact</a>
      </header>

      <main id="main">
        <section className="portfolio-hero" aria-labelledby="hero-title">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="wrap hero-inner">
            <div className="hero-copy">
              <div className="hero-identity">
                <h1 id="hero-title" data-reveal>Wijaya Pratama</h1>
                <p className="hero-role" data-reveal>Full-Stack Developer <span aria-hidden="true">/</span> Data &amp; AI</p>
                <ul className="hero-experience" aria-label="Experience highlights">
                  <li><strong>Team Leader</strong><span>Underwater Robotics</span></li>
                  <li><strong>IT Support Intern</strong><span>BKI</span></li>
                  <li><strong>Practicum Assistant</strong><span>Informatics Laboratory</span></li>
                  <li><strong>Web Developer Intern</strong><span>CAATIS</span></li>
                  <li><strong>Teaching Assistant</strong><span>Data Structures</span></li>
                </ul>
              </div>
              <div className="actions">
                <a className="button primary" href="#projects">View my work</a>
                <a className="button outline" href="/CV_Wijaya_Pratama_ATS.pdf" download><Download size={17} /> Download CV</a>
              </div>
            </div>
            <div className="hero-visual">
              <Image src={portrait} alt="Portrait of Wijaya Pratama" preload sizes="(max-width: 760px) 230px, 410px" />
            </div>
            <a className="explore" href="#about"><ArrowDown size={16} /> Explore portfolio</a>
          </div>
        </section>

        <section id="about" className="wrap section about">
          <div><p className="eyebrow">About</p><Heading title="Software for everyday workflows." /></div>
          <div className="about-copy">
            <p>I study Informatics at Telkom University and work across full-stack development, data analytics, and applied AI. During my internship at BKI, I built a web app that generates debit notes, cost estimates, and invoices in one place.</p>
            <p>I built AdminFlow to manage requests and approvals with role-based access. With Job Market Intelligence, I turned job postings into an interactive dashboard for exploring in-demand skills and salary patterns. In SIMPRO, I used text similarity to flag similar proposal titles and recommend academic supervisors.</p>
            <p>I’m open to roles in full-stack development, data analytics, and applied AI, where I can help teams build useful software, make sense of data, or bring AI into everyday workflows.</p>
          </div>
        </section>

        <section id="skills" className="expertise section">
          <div className="wrap">
            <p className="eyebrow">Expertise</p><Heading title="What I can build." />
            <div className="skill-list">
              {skills.map((skill, index) => {
                const expanded = selectedSkill === index;
                const detailId = `skill-detail-${index}`;
                return (
                <article key={skill.title} className="skill">
                  <h3>
                    <button
                      type="button"
                      className="skill-toggle"
                      aria-controls={detailId}
                      aria-expanded={expanded}
                      onClick={() => setSelectedSkill((current) => current === index ? null : index)}
                    >
                      {skill.title}
                      <ChevronDown size={17} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={detailId} className="skill-detail" hidden={!expanded}>
                    <p>{skill.detail}</p><p className="tech">{skill.tools}</p><p className="example">{skill.example}</p>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        </section>

        <div className="marquee">
          <div aria-hidden="true">
            {[0, 1].map((copy) => (
              <div className="marquee-group" key={copy}>
                {[0, 1, 2, 3].map((repeat) => (
                  <span key={repeat}>FULL-STACK DEVELOPMENT <b>✦</b> DATA ANALYTICS <b>✦</b> APPLIED AI <b>✦</b></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <section id="projects" className="section work">
          <div className="wrap">
            <p className="eyebrow">Portfolio</p><Heading title="Selected work." />
            <div className="work-window">
              <div className="work-track">
                {projects.map((project, index) => (
                  <article key={project.title} className="work-card">
                    <p className="eyebrow">{project.category}</p>
                    <h3>{summaries[index][0]}</h3>
                    <p>{summaries[index][1]}</p>
                    <ul className="tags">{project.stack.slice(0, 4).map((tag) => <li key={tag}>{tag}</li>)}</ul>
                    <div className="actions">
                      {project.liveUrl && <a className="button primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo</a>}
                      <a className="button outline" href={project.githubUrl} target="_blank" rel="noreferrer">Source code</a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="publications" className="wrap section about publications" aria-label="Research and publications">
          <Heading title="Research & Publications." />
          <div className="publication-carousel">
            <div className="publication-window" ref={publicationWindow}>
              <ul className="publication-list" style={{ transform: `translateX(-${publicationIndex * 100}%)` }}>
            {publications.map(({ title, authors, conference, year, summary, url }, index) => (
              <li className="publication" key={url} inert={publicationIndex !== index}>
                <h3>{title}</h3>
                <p>{authors.map((author, index) => (
                  <span key={author}>{index > 0 && ", "}{author === "Wijaya Pratama" ? <strong>{author}</strong> : author}</span>
                ))}</p>
                <p className="publication-meta">{conference} · {year} · IEEE</p>
                <p>{summary}</p>
                <a className="button outline" href={url} target="_blank" rel="noreferrer" aria-label={`View on IEEE Xplore: ${title}`}>View on IEEE Xplore</a>
              </li>
            ))}
              </ul>
            </div>
            <div className="publication-controls" aria-label="Publication controls" role="group">
              {publications.map(({ url }, index) => (
                <button type="button" className="publication-dot" key={url} aria-label={`Show publication ${index + 1}`} aria-current={index === publicationIndex ? "true" : undefined} onClick={() => setPublicationIndex(index)} />
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" className="section achievements-band">
          <div className="wrap about">
          <div>
            <p className="eyebrow">Recognition</p>
            <Heading title="Achievements." />
            <p className="achievement-touch-hint">Tap an achievement to view its certificate.</p>
          </div>
          <ul className="achievements">
            {achievements.map(({ title, subtitle }) => (
              <li key={title}>
                <button type="button" aria-haspopup="dialog" onClick={() => {
                  setCertificateTitle(title);
                  certificateDialog.current?.showModal();
                }}>
                  <strong>{title}</strong><span>{subtitle}</span>
                </button>
              </li>
            ))}
          </ul>
          <dialog ref={certificateDialog} className="achievement-dialog" aria-labelledby="certificate-title" onClose={() => setCertificateTitle(null)}>
            <div className="achievement-dialog-header">
              <h3 id="certificate-title">{certificateTitle}</h3>
              <form method="dialog">
                <button className="button outline" aria-label="Close certificate"><X size={18} aria-hidden="true" /></button>
              </form>
            </div>
            {certificateTitle && (
              <>
                <div className="achievement-preview">
                  <Image src={`/projects/assets/${encodeURIComponent(certificateTitle)}.preview.jpg`} alt={`Certificate for ${certificateTitle}`} fill sizes="(max-width: 760px) 90vw, 720px" />
                </div>
                <a className="button outline" href={`/projects/assets/${encodeURIComponent(certificateTitle)}.pdf`} target="_blank" rel="noreferrer">Open original PDF</a>
              </>
            )}
          </dialog>
          </div>
        </section>

        <section id="certificates" className="wrap section certificates">
          <p className="eyebrow">Professional development</p><Heading title="Certificates." />
          <div className="certificate-grid">
            {courses.map(({ title, image }) => (
              <a href={image} key={title} target="_blank" rel="noreferrer">
                <span className="certificate-preview">
                  <Image src={image} alt="" width={320} height={208} sizes="(max-width: 760px) 45vw, 23vw" />
                </span>
                <strong>{title}</strong>
              </a>
            ))}
          </div>
        </section>

        <footer id="contact" className="contact">
          <div className="wrap section">
            <p className="eyebrow">Contact</p><Heading title="Let's work together." />
            <p>Open to full-stack development, data analytics, and applied AI roles.</p>
            <div className="actions">
              <a className="button primary" href={`mailto:${email}`}><Mail size={17} /> Email me</a>
              <a className="button outline" href="/CV_Wijaya_Pratama_ATS.pdf" download><Download size={17} /> Download CV</a>
              <a className="button outline" href={linkedin}><FaLinkedin size={17} /> LinkedIn</a>
              <a className="button outline" href={github}><FaGithub size={17} /> GitHub</a>
            </div>
            <p className="copyright">© 2026 Wijaya Pratama</p>
          </div>
        </footer>
      </main>
    </div>
  );
}
