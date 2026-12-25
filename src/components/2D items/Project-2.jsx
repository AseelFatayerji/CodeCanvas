import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";

export default function Project2D({
  name,
  disc,
  demo,
  link,
  icon,
  tags = [],
  color = "#a66bff",
}) {
  const [failed, setFailed] = useState(false);
  const preview =
    name != "BurnBites"
      ? demo?.startsWith("http")
        ? `https://api.microlink.io/?url=${encodeURIComponent(demo)}&screenshot=true&meta=false&embed=screenshot.url`
        : null
      : demo?.startsWith("http")
        ? `https://api.microlink.io/?url=${encodeURIComponent(link)}&screenshot=true&meta=false&embed=screenshot.url`
        : null;

  return (
    <article
      className="group flex h-full w-full select-none flex-col overflow-hidden rounded-3xl
        border-[3px] border-[#111] bg-white text-[#111]
        shadow-[6px_6px_0_var(--card-shadow,#111)]
        font-['Space_Grotesk',system-ui,sans-serif]"
    >
      <div
        className="relative grid h-36 shrink-0 place-items-center overflow-hidden border-b-[3px] border-[#111]"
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
        <span
          className="absolute left-3 top-3 flex gap-1.5 rounded-full bg-white/90 p-1.5"
          aria-hidden="true"
        >
          <i className="h-3 w-3 rounded-full bg-[#111]" />
          <i className="h-3 w-3 rounded-full bg-[#111]" />
          <i className="h-3 w-3 rounded-full bg-[#111]" />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="font-extrabold text-lg uppercase leading-tight ">
          {name}
        </h3>

        <p className="text-sm font-medium leading-snug text-pretty line-clamp-4">
          {disc}
        </p>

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
    </article>
  );
}
