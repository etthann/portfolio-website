"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "devil" | "light";

/** Flips the whole site between devil (black and red) and light (ivory and gold). */
export default function ModeSwitch() {
  const [mode, setMode] = useState<Mode>("devil");
  const flash = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const current = document.documentElement.dataset.mode;
    if (current === "light" || current === "devil") setMode(current);
  }, []);

  const choose = (next: Mode) => {
    if (next === mode) return;
    const el = flash.current;
    if (el) {
      el.style.background =
        next === "light"
          ? "radial-gradient(circle at 50% 40%, #fffbe8, #f3d98a 70%)"
          : "radial-gradient(circle at 50% 40%, #3a0303, #000 70%)";
      el.classList.remove("isOn");
      void el.offsetWidth;
      el.classList.add("isOn");
    }
    document.documentElement.dataset.mode = next;
    try {
      localStorage.setItem("mode", next);
    } catch {
      /* private mode: the choice just will not persist */
    }
    setMode(next);
  };

  return (
    <>
      <div className="modeSwitch" role="group" aria-label="Site theme">
        <button
          type="button"
          aria-pressed={mode === "light"}
          onClick={() => choose("light")}
        >
          Light
        </button>
        <button
          type="button"
          aria-pressed={mode === "devil"}
          onClick={() => choose("devil")}
        >
          Devil
        </button>
      </div>
      <div ref={flash} className="modeFlash" aria-hidden="true" />
    </>
  );
}
