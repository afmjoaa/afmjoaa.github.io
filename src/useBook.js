import { useEffect, useState } from "react";

/** Old site routes, printed on earlier CVs, mapped to their place in the book. */
const LEGACY = { "#/project": "systems", "#/about": "contents", "#/resume": "top" };
const sections = () => [...document.querySelectorAll("details.section")];

/** Reading position: current chapter title and progress through the page. */
export function useReadingPosition() {
  const [position, setPosition] = useState({ where: "", progress: 0 });
  useEffect(() => {
    const update = () => {
      const passed = [...document.querySelectorAll(".chapter")].filter((c) => c.getBoundingClientRect().top < window.innerHeight / 3);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPosition({ where: passed.at(-1)?.dataset.title ?? "", progress: max > 0 ? window.scrollY / max : 0 });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return position;
}

/** Deep links, legacy links, printing and the "open every section" control. */
export function useSections() {
  const [allOpen, setAllOpen] = useState(false);
  useEffect(() => {
    const follow = () => {
      const id = LEGACY[window.location.hash] ?? window.location.hash.slice(1);
      const target = document.getElementById(id);
      if (target?.tagName === "DETAILS") target.open = true;
      if (LEGACY[window.location.hash]) target?.scrollIntoView();
    };
    const openForPrint = () => sections().forEach((d) => (d.open = true));
    follow();
    window.addEventListener("hashchange", follow);
    window.addEventListener("beforeprint", openForPrint);
    return () => {
      window.removeEventListener("hashchange", follow);
      window.removeEventListener("beforeprint", openForPrint);
    };
  }, []);
  const toggleAll = () => {
    sections().forEach((d) => (d.open = !allOpen));
    setAllOpen(!allOpen);
  };
  return { allOpen, toggleAll };
}
