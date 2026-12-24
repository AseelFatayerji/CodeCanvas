import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const notch = "absolute size-8 rounded-full border-4 border-black bg-[#0b0a12]";

export default function CertificateTicket({
  number,
  name,
  issuer,
  year,
  color = "#5BE6A6",
  onVerify,
  tilt = 0,
}) {
  const [torn, setTorn] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const verify = () => {
    if (torn) return onVerify();
    setTorn(true);
    timer.current = setTimeout(onVerify, 800);
  };

  return (
    <article
      className="relative flex min-h-44 w-full max-w-sm text-black select-none"
      style={{ rotate: `${tilt}deg` }}
    >
      <div
        className={`relative flex min-w-0 flex-1 flex-col items-start rounded-l-2xl border-[3px] border-black p-4 shadow-[6px_6px_0_#fff] [border-style:solid_dashed_solid_solid] `}
        style={{ backgroundColor: color }}
      >
        <p className="font-['Caveat',cursive] text-2xl font-bold">
          No. {String(number).padStart(2, "0")}
        </p>
        <h3 className="mt-auto py-2 space-grotesk text-base uppercase leading-tight wrap-break-word">
          {name}
        </h3>
        <p className="mt-auto fredoka text-lg">{issuer}</p>

        <span
          aria-hidden="true"
          className={`${notch} -right-9.5 -top-0.5 -translate-x-1/2 -translate-y-1/2`}
        />
        <span
          aria-hidden="true"
          className={`${notch} -right-9.5 -bottom-0.5 -translate-x-1/2 translate-y-1/2`}
        />
      </div>

      <motion.div
        className="flex w-20 shrink-0 origin-bottom-left"
        animate={torn ? { x: 16, y: 10, rotate: 9 } : { x: 0, y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 12 }}
      >
        <div
          className={`relative flex w-full flex-col items-center justify-between rounded-r-2xl border-[3px] border-black px-2 py-4 shadow-[6px_6px_0_#fff] [border-style:solid_solid_solid_dashed]
          `}
          style={{ backgroundColor: color }}
        >
          <span
            aria-hidden="true"
            className={`${notch} -left-0.5 -top-0.5 -translate-x-1/2 -translate-y-1/2`}
          />
          <span
            aria-hidden="true"
            className={`${notch} -left-0.5 -bottom-0.5 -translate-x-1/2 translate-y-1/2`}
          />

          <p className="font-['Bungee',sans-serif] text-sm">{year}</p>

          {onVerify && (
            <button
              type="button"
              onClick={verify}
              aria-label={`Verify ${name}`}
              className="grid h-8 w-full cursor-pointer place-items-center rounded-lg bg-black text-xs font-['Space_Grotesk',sans-serif] font-bold text-white transition-transform hover:-translate-y-1"
            >
              {torn ? "View" : "Verify"}
            </button>
          )}
        </div>
      </motion.div>
    </article>
  );
}
