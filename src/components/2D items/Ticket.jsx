import { useState } from "react";

const notch =
  "absolute left-[-1.5px] size-8 -translate-x-1/2 rounded-full border-4 border-black bg-[#0b0a12]";

export default function CertificateTicket({
  number,
  name,
  issuer,
  year,
  description,
  color = "#5BE6A6",
  onVerify,
  tilt = 0,
}) {
  const [verified, setVerified] = useState(false);

  return (
    <article
      className="relative flex min-h-44 w-full max-w-sm rounded-2xl border-[3px] border-black bg-[#5BE6A6] text-black shadow-[6px_6px_0_#fff]"
      style={{ backgroundColor: color, rotate: `${tilt}deg` }}
    >
      <div className="flex min-w-0 flex-1 flex-col items-start p-4">
        <p className="font-['Caveat',cursive] text-2xl font-bold">
          No. {String(number).padStart(2, "0")}
        </p>
        <h3 className="mt-auto py-2 font-['Bungee',sans-serif] text-base uppercase leading-tight wrap-break-word">
          {name}
        </h3>
        {description && (
          <p className="mb-2 font-['Space_Grotesk',sans-serif] text-xs font-medium leading-snug">
            {description}
          </p>
        )}
        <p className="mt-auto font-['Space_Grotesk',sans-serif] text-sm font-bold">
          {issuer}
        </p>
      </div>

      <div className="relative flex w-20 shrink-0 flex-col items-center justify-between border-l-[3px] border-dashed border-black px-2 py-4">
        <span aria-hidden="true" className={`${notch} top-[-2px] -translate-y-1/2`} />
        <span aria-hidden="true" className={`${notch} bottom-[-2px] translate-y-1/2`} />

        <p className="font-['Bungee',sans-serif] text-sm">{year}</p>

        {onVerify && (
          <button
            type="button"
            onClick={() => {
              setVerified(true);
              onVerify();
            }}
            aria-label={`Verify ${name}`}
            className="grid h-10 w-full cursor-pointer place-items-center rounded-lg bg-black text-sm font-['Space_Grotesk',sans-serif] font-bold text-white transition-transform hover:-translate-y-1"
          >
            Verify
          </button>
        )}
      </div>
      {verified && (
        <span className="pointer-events-none absolute bottom-10 left-1/3 -rotate-12 rounded-md border-4 border-black bg-white px-2 font-['Bungee',sans-serif] text-sm">
          VERIFIED ✓
        </span>
      )}
    </article>
  );
}