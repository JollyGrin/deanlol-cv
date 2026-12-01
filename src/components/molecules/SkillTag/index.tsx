"use client";

import { BorderBeam } from "@/components/atoms/BorderBeam";
import { SKILL_GROUPS, SKILL_MAP } from "@/data/cv/skills";
import { useTagHoverStore } from "@/store/TagHover/store";
import { useEffect, useRef, useState } from "react";
import { IconType } from "react-icons";

const iconFor = (skill: string): IconType | undefined =>
  SKILL_MAP.find(([key]) => key.toLowerCase() === skill.toLowerCase())?.[1];

const SkillTag = ({
  skill,
  compact = false,
}: {
  skill: string;
  compact?: boolean;
}) => {
  const setHoverTag = useTagHoverStore((store) => store.setHoveredTag);
  const isHovering = useTagHoverStore((store) => store.hoveredTag) === skill;
  function setHover() {
    setHoverTag(skill);
  }
  function clearHover() {
    setHoverTag("");
  }

  const Icon = iconFor(skill);

  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  useEffect(() => {
    if (compact) return;
    const updateCursorPosition = (e: MouseEvent) => {
      if (isHovering) {
        setCursorPosition({ x: e.clientX, y: e.clientY });
      }
    };

    document.addEventListener("mousemove", updateCursorPosition);
    return () =>
      document.removeEventListener("mousemove", updateCursorPosition);
  }, [isHovering, compact]);

  if (typeof window === "undefined") return null;

  return (
    <>
      <div
        onMouseOver={setHover}
        onMouseOut={clearHover}
        className={`flex shrink-0 bg-shadow items-center gap-1 text-foreground rounded-full hover:opacity-75 select-none whitespace-nowrap transition-colors ${
          compact ? "py-0.5 px-2 text-xs" : "py-1 px-3"
        } ${isHovering ? "ring-2 ring-foreground" : ""}`}
      >
        {Icon ? <Icon /> : ""}
        <p>{skill}</p>
      </div>
      {Icon && !compact && (
        <div
          /**
           * NOTE: This is the icon display when hovering over a style tag:
           * on mobile: place on top right of screen
           * not on mobile: hover next to the cursor
           * */
          className="fixed pointer-events-none z-50 bg-background rounded-full right-4 top-4 hidden sm:block sm:right-auto sm:top-auto"
          style={{
            left:
              window?.innerWidth >= 640
                ? `${cursorPosition?.x + 15}px`
                : undefined,
            top:
              window?.innerWidth >= 640
                ? `${cursorPosition?.y - 15}px`
                : undefined,
            transform: "translate(0, 0)",
            opacity: isHovering ? 1 : 0,
            rotate: isHovering ? "0deg" : "40deg",
            transitionProperty: "opacity, rotate",
            transitionDuration: "0.5s",
            transitionTimingFunction: "ease",
          }}
        >
          <Icon className="w-6 h-6 text-foreground m-3" />
          <BorderBeam />
        </div>
      )}
    </>
  );
};

/** Full skill list, grouped. Also shows a compact sticky bar once it scrolls out of view. */
export const SkillTags = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [showBar, setShowBar] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) =>
      setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={ref} className="flex flex-col gap-3 w-full">
        {SKILL_GROUPS.map((group) => (
          <div key={group.label} className="flex flex-col items-center gap-1">
            <p className="font-mono text-xs opacity-60">{group.label}</p>
            <div className="flex flex-wrap gap-2 w-full justify-center">
              {group.skills.map((skill) => (
                <SkillTag key={skill + "skillstag"} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className={`fixed top-0 inset-x-0 z-40 bg-background border-b border-shadow transition-transform duration-300 ${
          showBar ? "translate-y-0" : "-translate-y-full"
        }`}
        aria-hidden={!showBar}
      >
        <div className="flex gap-1.5 overflow-x-auto px-4 py-2 max-w-[1100px] mx-auto md:flex-wrap md:justify-center md:overflow-visible">
          {SKILL_GROUPS.flatMap((group) => group.skills).map((skill) => (
            <SkillTag key={skill + "skillsbar"} skill={skill} compact />
          ))}
        </div>
      </div>
    </>
  );
};
