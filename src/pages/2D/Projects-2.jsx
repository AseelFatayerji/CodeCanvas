import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useRef, useState } from "react";

export default function Project2D({
  name,
  disc,
  demo,
  link,
  icon,
  tags = [],
  color = "#a66bff",
  image,
}) {
  const [failed, setFailed] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const zoom = useRef(null);
  const preview =
    image ??
    (demo?.startsWith("http")
      ? `https://api.microlink.io/?url=${encodeURIComponent(demo)}&screenshot=true&meta=false&embed=screenshot.url`
      : null);

  return (
    <article
      className={`group flex ${collapsed ? "h-auto" : "h-full"} w-full select-none flex-col overflow-hidden rounded-3xl
        border-[3px] border-[#111] bg-white text-[#111]
        shadow-[6px_6px_0_var(--card-shadow,#111)]
        font-['Space_Grotesk',system-ui,sans-serif]`}
    >
      <div
        className={`relative grid ${collapsed ? "h-12" : "h-36"} shrink-0 place-items-center overflow-hidden border-b-[3px] border-[#111]`}
        style={{ backgroundColor: color }}
      >
        <FontAwesomeIcon icon={icon} aria-hidden="true" className="text-5xl" />
        {preview && !failed && (
          <img
            src={preview}
            alt={`Preview of ${name}`}
            loading="lazy"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
          />
        )}
        <span className="absolute left-3 top-3 flex gap-1.5 rounded-full bg-white/90 p-1.5">
          {[
            ["#FF5F57", "Restore", () => setCollapsed(false)],
            ["#FEBC2E", "Minimize", () => setCollapsed(true)],
            ["#28C840", "Enlarge", () => zoom.current.showModal()],
          ].map(([dot, label, action]) => (
            <button
              key={label}
              type="button"
              onClick={action}
              aria-label={`${label} ${name}`}
              title={label}
              className="h-4 w-4 cursor-pointer rounded-full border-2 border-[#111] hover:scale-125"
              style={{ backgroundColor: dot }}
            />
          ))}
        </span>
      </div>
      <div className={`${collapsed ? "hidden" : "flex"} flex-1 flex-col gap-1 p-4`}>

        <h3 className="font-['Bungee',sans-serif] text-lg uppercase leading-tight">
          {name}
        </h3>

        <p className="text-sm font-medium leading-snug text-pretty line-clamp-4">{disc}</p>

        {tags.length > 0 && (
          <ul className="mt-1 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border-2 border-[#111] bg-[#2ec4b6] px-3 text-sm font-bold"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-4 pb-1 text-sm">
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
            style={{ backgroundColor: color }}
          >
            Demo
          </a>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-white"
          >
            Code
          </a>
        </div>
      </div>
      {collapsed && (
        <p className="truncate p-3 font-['Bungee',sans-serif] text-sm uppercase">{name}</p>
      )}
      <dialog
        ref={zoom}
        onClick={() => zoom.current.close()}
        className="m-auto max-w-[90vw] rounded-2xl border-[3px] border-black bg-white p-3 backdrop:bg-black/80"
      >
        {preview && !failed ? (
          <img src={preview} alt={`Preview of ${name}`} className="max-h-[80vh]" />
        ) : (
          <p className="p-8 font-bold">No preview yet</p>
        )}
      </dialog>
    </article>
  );
}