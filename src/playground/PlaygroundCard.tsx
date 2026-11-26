import { useState, type ReactNode } from "react";

type LessonId =
  | `D${number}S${number}`
  | `D${number}S${number}${"A" | "B"}`
  | `D${number}EX${number}`
  | `D${number}EX${number}${"A" | "B"}`;

type PlaygroundCardProps = {
  title: string;
  description: string;
  lessonId: LessonId;
  tag?: string;
  children: ReactNode;
  toggleable?: boolean;
  startLabel?: string;
  stopLabel?: string;
};

export function PlaygroundCard({
  title,
  description,
  tag,
  lessonId,
  children,
  toggleable = true,
  startLabel = "Start Demo",
  stopLabel = "Stop Demo",
}: PlaygroundCardProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <section className="playground-card">
      <div className="playground-card-heading">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>

        <div className="playground-tags">
          <span className="playground-lesson-id">{lessonId}</span>

          <span className="playground-tag">{tag}</span>
        </div>
      </div>

      {toggleable && (
        <div>
          <button
            type="button"
            onClick={() => {
              setIsVisible((prev) => !prev);
              console.log(`${title} is now ${!isVisible ? "visible" : "hidden"}`);
            }}
          >
            {isVisible ? stopLabel : startLabel}
          </button>
        </div>
      )}

      {(!toggleable || isVisible) && <div style={{ marginTop: "1rem" }}>{children}</div>}
    </section>
  );
}
