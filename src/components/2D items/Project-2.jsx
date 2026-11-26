import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const btn =
  "inline-block rounded-xl border-[3px] border-[#111] px-5 py-2 font-bold text-[#111] " +
  "shadow-[5px_5px_0_#111] transition duration-100 " +
  "hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-[2px_2px_0_#111] " +
  "active:translate-x-[5px] active:translate-y-[5px] active:shadow-none";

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
      className="group flex h-full w-full max-w-sm select-none flex-col overflow-hidden rounded-2xl
        border-[3px] border-[#111] bg-white text-[#111]
        shadow-[6px_6px_0_var(--card-shadow,#111)]
        font-['Space_Grotesk',system-ui,sans-serif]"
    >
      {/* Thumbnail / icon area */}
      <div
        className="relative grid h-44 place-items-center border-b-[3px] border-[#111]"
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
          className="text-6xl transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110"
        />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-['Bungee',sans-serif] text-2xl uppercase leading-tight">
          {name}
        </h3>

        <p className="mt-2 text-base text-pretty">{disc}</p>

        {tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-2">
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

        <div className="mt-auto flex flex-wrap gap-4 pt-5">
          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn}`}
            style={{ backgroundColor: color }}
          >
            View Demo
          </a>
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btn} bg-white`}
          >
            View Repo
          </a>
        </div>
      </div>
    </article>
  );
}