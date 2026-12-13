import React, { createContext, useState, useEffect } from "react";
import content from "./data.json";
import { useProjects } from "./useProjects";

export const Settings = createContext(null);
export const ProjectData = createContext(null);

function usePreference(key, options, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      if (options.includes(saved)) return saved;
    } catch { /* Private browsing may block storage. */ }
    return fallback;
  });

  useEffect(() => {
    try { localStorage.setItem(key, value); } catch { /* Use in-memory state. */ }
  }, [key, value]);
  return [value, setValue];
}

export function SettingsProvider({ children }) {
  const [lang, setLang] = usePreference("language", ["tr", "en"], "tr");
  const [theme, setTheme] = usePreference("theme", ["light", "dark"],
    matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
  }, [lang, theme]);

  return (
    <Settings.Provider value={{
      lang, theme, text: content[lang],
      toggleLang: () => setLang(lang === "tr" ? "en" : "tr"),
      toggleTheme: () => setTheme(theme === "light" ? "dark" : "light"),
    }}>
      {children}
    </Settings.Provider>
  );
}

export function ProjectsProvider({ children }) {
  const { text } = React.useContext(Settings);
  const data = useProjects(text.projectList);
  return <ProjectData.Provider value={data}>{children}</ProjectData.Provider>;
}
