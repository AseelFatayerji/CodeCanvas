import { faStar, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import React from "react";

function TestimonialCard({ info }) {
  return (
    <>
      <motion.figure
        key={info.id}
        initial={{ opacity: 0, y: -24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ backgroundColor: info.color }}
        className={`ink my-2 flex flex-col justify-between w-[80%] max-w-84 content-start gap-3.5 rounded-[14px] px-5 pt-5 pb-6 shadow-[6px_6px_0_oklch(0.16_0.02_60)]`}
      >
        <div className="flex flex-col gap-3.5">
          <div className="flex items-center gap-2">
            <span aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <FontAwesomeIcon
                  key={i}
                  icon={faStar}
                  className={i < info.rating ? "" : "opacity-25"}
                />
              ))}
            </span>
            <b className="font-light">{info.rating.toFixed(1)}</b>
          </div>
          <blockquote className="space-grotesk leading-snug wrap-break-word">
            {info.quote}
          </blockquote>
        </div>
        <div className="flex flex-col gap-3.5">
          <figcaption className="flex items-center gap-3 text-sm text-[oklch(0.36_0.02_60)]">
            {info.avatar ? (
              <img
                src={info.avatar}
                alt={`Portrait of ${info.name}`}
                draggable={false}
                loading="lazy"
                className={`ink h-12 w-12 shrink-0 rounded-full object-cover`}
              />
            ) : (
              <div
                className={`ink grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black text-white text-xl`}
              >
                <FontAwesomeIcon icon={faUser} />
              </div>
            )}
            <span className="min-w-0">
              <b className="block text-[oklch(0.16_0.02_60)]">{info.name}</b>
              <h5 className="font-light text-black/50">{info.role}</h5>
            </span>
          </figcaption>
          <span className="space-grotesk w-fit justify-self-start space-grotesk rounded-md bg-[oklch(0.16_0.02_60)] px-2 py-1 text-xs font-semibold text-white">
            {info.tag}
          </span>
        </div>
      </motion.figure>
    </>
  );
}

export default TestimonialCard;
