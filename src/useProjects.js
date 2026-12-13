import axios from "axios";
import { useEffect, useState } from "react";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 6500,
});

export function useProjects(localProjects) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    api.post("/posts", { projects: localProjects }, { signal: controller.signal })
      .then(({ data }) => {
        // Only accept the two known demos. Keep navigation local.
        const projects = localProjects.map((item, index) => {
          const project = data.projects?.[index];
          if (item.id !== project?.id || typeof project.description !== "string") {
            throw new Error("Unexpected project data");
          }
          return { ...item, description: project.description };
        });
        if (!controller.signal.aborted) {
          setResult({ source: localProjects, projects, status: "ready" });
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResult({ source: localProjects, projects: localProjects, status: "error" });
        }
      });
    return () => controller.abort();
  }, [localProjects, attempt]);

  const current = result?.source === localProjects;
  return {
    projects: current ? result.projects : localProjects,
    status: current ? result.status : "loading",
    retry() {
      setResult(null);
      setAttempt(n => n + 1);
    },
  };
}
