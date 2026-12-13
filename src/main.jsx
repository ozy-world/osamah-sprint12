import React from "react";
import { createRoot } from "react-dom/client";
import { SettingsProvider, ProjectsProvider } from "./Settings";
import { Hero, Skills, Profile, Projects, Contact } from "./Sections";
import { Tasks, Quiz } from "./Examples";
import "./style.css";
import "./examples.css";

function Portfolio() {
  return (
    <>
      <Hero />
      <main>
        <Skills />
        <Profile />
        <ProjectsProvider><Projects /></ProjectsProvider>
      </main>
      <Contact />
    </>
  );
}

const pages = { "/tasks": Tasks, "/quiz": Quiz };
const Page = pages[location.protocol === "file:" ? "/" + location.search.slice(1) : location.pathname] || Portfolio;

createRoot(document.getElementById("root")).render(
  <SettingsProvider><Page /></SettingsProvider>
);
