import React, { useState, useEffect } from "react";
import { useContext } from "react";
import { Settings } from "./Settings";
export function Quiz() {
  const {text: {questions, demo: t}} = useContext(Settings);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const done = index === questions.length;
  return (
    <main className="mini">
      <a href={location.protocol === "file:" ? location.pathname : "/"}>← Portfolio</a>
      <p>{t.practice}</p>
      <h1>{t.quiz}</h1>
      {done ? (
        <>
          <h2>
            {answers.filter((a, i) => a === questions[i].correct).length} /{" "}
            {questions.length}
          </h2>
          {questions.map((q, i) => (
            <p key={q.q}>
              {q.q}
              <br />
              {t.correct}: <strong>{q.a[q.correct]}</strong>{" "}
              {answers[i] === q.correct ? "✓" : "✗"}
            </p>
          ))}
          <button
            onClick={() => {
              setIndex(0);
              setAnswers([]);
              setSelected(null);
            }}
          >
            {t.again}
          </button>
        </>
      ) : (
        <>
          <p>
            {t.question} {index + 1} / {questions.length}
          </p>
          <h2>{questions[index].q}</h2>
          <fieldset>
            <legend>{t.choose}</legend>
            {questions[index].a.map((a, i) => (
              <label key={a}>
                <input
                  type="radio"
                  name="answer"
                  checked={selected === i}
                  onChange={() => setSelected(i)}
                />
                {a}
              </label>
            ))}
          </fieldset>
          <button
            disabled={selected === null}
            onClick={() => {
              setAnswers([...answers, selected]);
              setIndex(index + 1);
              setSelected(null);
            }}
          >
            {index === questions.length - 1 ? t.results : t.next}
          </button>
        </>
      )}
    </main>
  );
}
export function Tasks() {
  const {text: {demo: t}} = useContext(Settings);
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("study-tasks"));
      return Array.isArray(saved) ? saved.filter(item =>
        typeof item?.text === "string" && typeof item.done === "boolean" && item.id
      ) : [];
    } catch {
      return [];
    }
  });
  const [value, setValue] = useState("");
  const [filter, setFilter] = useState("all");
  useEffect(() => {
    try {
      localStorage.setItem("study-tasks", JSON.stringify(tasks));
    } catch {}
  }, [tasks]);
  return (
    <main className="mini">
      <a href={location.protocol === "file:" ? location.pathname : "/"}>← Portfolio</a>
      <p>{t.study}</p>
      <h1>{t.today}</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (value.trim()) {
            setTasks([
              ...tasks,
              { id: crypto.randomUUID(), text: value.trim(), done: false },
            ]);
            setValue("");
          }
        }}
      >
        <label htmlFor="task">{t.newTask}</label>
        <div className="task-entry">
          <input
            id="task"
            maxLength={150}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={t.example}
          />
          <button disabled={!value.trim()}>{t.add}</button>
        </div>
      </form>
      <p>{tasks.filter((t) => !t.done).length} {t.remaining}</p>
      <div className="actions">
        {[
          ["all", t.all],
          ["active", t.active],
          ["done", t.done],
        ].map(([key, label]) => (
          <button
            key={key}
            aria-pressed={filter === key}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <ul>
        {tasks
          .filter(
            (t) => filter === "all" || (filter === "done" ? t.done : !t.done),
          )
          .map((task) => (
            <li key={task.id}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() =>
                    setTasks(
                      tasks.map((t) =>
                        t.id === task.id ? { ...t, done: !t.done } : t,
                      ),
                    )
                  }
                />
                <span
                  style={{
                    textDecoration: task.done ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </span>
              </label>
              <button
                aria-label={task.text + t.remove}
                onClick={() => setTasks(tasks.filter((t) => t.id !== task.id))}
              >
                {t.delete}
              </button>
            </li>
          ))}
      </ul>
      {!tasks.length && <p>{t.first}</p>}
    </main>
  );
}
