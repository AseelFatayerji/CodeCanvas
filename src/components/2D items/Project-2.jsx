import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function Project2D({
  name,
  disc,
  demo,
  link,
  icon,
  tags = [],
  color = "#a66bff",
}) {
  return (
    <article
      className="group flex h-full w-full select-none flex-col overflow-hidden rounded-3xl
        border-[3px] border-[#111] bg-white text-[#111]
        shadow-[6px_6px_0_var(--card-shadow,#111)]
        font-['Space_Grotesk',system-ui,sans-serif]"
    >
      <div
        className="relative grid h-28 shrink-0 place-items-center border-b-[3px] border-[#111] p-5"
        style={{ backgroundColor: color }}
      >
        <span className="absolute left-3 top-3 flex gap-1.5" aria-hidden="true">
          <i className="h-3 w-3 rounded-full bg-[#111]" />
          <i className="h-3 w-3 rounded-full bg-[#111]" />
          <i className="h-3 w-3 rounded-full bg-[#111]" />
        </span>
        <FontAwesomeIcon
          icon={icon}
          aria-hidden="true"
          className="text-5xl transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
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
    </article>
  );
}