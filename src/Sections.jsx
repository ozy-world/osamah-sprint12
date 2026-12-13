import React, { useContext, useState } from "react";
import { Github, ArrowUp, Linkedin, Copy, Sun, Moon, Check, RefreshCw } from "lucide-react";
import { Settings, ProjectData } from "./Settings";
import profile from "./profile.json";
import code from "./Examples.jsx?url";

function Preferences() {
  const { text, theme, toggleLang, toggleTheme } = useContext(Settings);
  const dark = theme === "dark";
  return (
    <div className="preferences">
      <button onClick={toggleLang}>{text.switchLang}</button>
      <button onClick={toggleTheme} aria-pressed={dark}>
        <span className="switch">{dark ? <Sun size={17}/> : <Moon size={17} fill="currentColor"/>}</span>
        {dark ? text.light : text.dark}
      </button>
    </div>
  );
}

function Photo({ src, alt }) {
  return <img className="photo" src={src} alt={alt} onError={e => {
    if (!e.currentTarget.src.endsWith("/avatar.svg")) e.currentTarget.src = "/avatar.svg";
  }}/>;
}

export function Hero() {
  const { text } = useContext(Settings);
  return (
    <header id="home">
      <a className="skip" href="#skills">{text.skip}</a>
      <div className="wrap">
        <div className="bar"><strong>osamah</strong><Preferences /></div>
        <div className="hero">
          <div>
            <h1>{text.title}</h1>
            <p>{text.intro}</p>
            <div className="actions">
              <a href={profile.github}><Github/>GitHub</a>
              <a href={profile.linkedin}><Linkedin/>LinkedIn</a>
            </div>
          </div>
          <Photo src="/workspace.jpg" alt={text.desk}/>
        </div>
      </div>
    </header>
  );
}

export function Skills() {
  const { text } = useContext(Settings);
  return (
    <section id="skills" className="wrap skills">
      <h2>{text.skills}</h2>
      <ul>{profile.skills.map(([name, icon]) =>
        <li key={icon}><span className={icon}>
          <img src={'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/' + icon + '/' + icon + '-original.svg'} alt="" onError={e => {
            e.currentTarget.hidden = true;
          }}/>
          <b aria-hidden="true">{icon === "javascript" ? "JS" : icon === "nodejs" ? "Node" : name}</b>
        </span>{name}</li>
      )}</ul>
    </section>
  );
}

export function Profile() {
  const { text } = useContext(Settings);
  return (
    <section className="profile">
      <div className="wrap">
        <h2>{text.profile}</h2>
        <div className="columns">
          <div>
            <h3>{text.basic}</h3>
            <dl>{text.facts.map(([key, value]) =>
              <div key={key}><dt>{key}</dt><dd>{value}</dd></div>
            )}</dl>
          </div>
          <Photo src="https://github.com/ozy-world.png?size=600" alt={profile.name}/>
          <div><h3>{text.about}</h3>{text.bio.map(p => <p key={p}>{p}</p>)}</div>
        </div>
      </div>
    </section>
  );
}

function Preview({ project }) {
  const { text } = useContext(Settings);
  const quiz = project.id === "quiz";
  const question = text.questions[0];
  const rows = quiz ? question.a : ["JavaScript", "React", "CSS Grid"];
  return (
    <div aria-hidden="true" className={'preview ' + project.id}>
      <div>
        <small>{quiz ? text.demo.practice : text.demo.study}</small>
        <strong>{quiz ? question.q : text.demo.today}</strong>
        {rows.map((row,i) => <span key={row}>
          <i>{i === (quiz ? question.correct : 0) && <Check size={14}/>}</i>{row}
        </span>)}
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const { text } = useContext(Settings);
  return (
    <article>
      <Preview project={project}/>
      <div className="details">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
        <div className="links">
          <a href={location.protocol === "file:" ? "?" + project.id : project.homepage}>{text.visit}</a>
          <a href={code} download="Examples.jsx">{text.source}</a>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const { text } = useContext(Settings);
  const { projects, status, retry } = useContext(ProjectData);
  return (
    <section id="projects">
      <div className="wrap">
        <h2>{text.projects}</h2>
        {status === "loading" && <p role="status">{text.loading}</p>}
        {status === "error" && <p role="alert">{text.error}
          <button onClick={retry}><RefreshCw size={16}/>{text.retry}</button>
        </p>}
        {projects.map(item => <ProjectCard key={item.id} project={item}/>)}
      </div>
    </section>
  );
}

export function Contact() {
  const { text } = useContext(Settings);
  const [notice, setNotice] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setNotice("copied");
    } catch { setNotice("failed"); }
  }
  return (
    <footer>
      <h2>{text.footer}</h2>
      <p>{text.note}</p>
      <a href={"mailto:" + profile.email}>{profile.email}</a>
      <div className="actions">
        <a href={profile.github} aria-label="GitHub"><Github/></a>
        <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin/></a>
        <button onClick={copy} aria-label={text.copy}><Copy/></button>
        <a href="#home" aria-label={text.top}><ArrowUp/></a>
      </div>
      <small role="status">{text[notice]}</small>
    </footer>
  );
}
