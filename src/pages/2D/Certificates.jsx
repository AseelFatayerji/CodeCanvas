import React, { useEffect, useRef, useState } from "react";
import CertificateTicket from "../../components/2D items/Ticket";
import Decor from "../../components/shapes/Decor";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAward } from "@fortawesome/free-solid-svg-icons";

function Certificates() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const COLORS = ["#FF6FB5", "#5BE6A6", "#8EC5FF", "#FFFFFF"];

  const certificates = __CERTIFICATES__.map((file, i) => {
    const [issuer, name, year] = file.name
      .replace(/\.[^.]+$/, "")
      .split("-")
      .map((part) => part.replace(/_/g, " "));

    return {
      name,
      issuer,
      year,
      image: file.url,
      color: COLORS[i % COLORS.length],
    };
  });

  const total = certificates.length;
  const visible = showAll ? certificates : certificates.slice(0, 5);

  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  return (
    <div className="mx-10 my-5 border-2 border-gray-600 rounded-4xl bg-[#05050a]  z-2">
      <div className=" p-10 flex justify-between">
        <h1 className="text-5xl">Proof I Did The Work</h1>
        <Decor loop="bounce" delay={1.3} duration="2.8s">
          <FontAwesomeIcon icon={faAward} className="text-5xl rotate-5" />
        </Decor>
      </div>
      <div className="grid justify-items-center gap-10 pb-28 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((cert, index) => (
          <CertificateTicket
            key={index}
            number={index + 1}
            name={cert.name}
            description={cert.description}
            year={cert.year}
            issuer={cert.issuer}
            color={cert.color}
            onVerify={() => setSelected(cert)}
            tilt={index % 2 == 0 ? -3 : 3}
          />
        ))}
        <button
          type="button"
          onClick={() => setShowAll(!showAll)}
          aria-expanded={showAll}
          className="flex min-h-44 w-full max-w-sm cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl border-[3px] border-black bg-[#8B2CF5] p-4 text-white shadow-[6px_6px_0_#fff] transition-transform hover:-translate-y-1"
          style={{ rotate: "3deg" }}
        >
          <span className="font-['Caveat',cursive] text-4xl font-bold">
            {showAll ? "okay, that's all" : "psst, there's more"}
          </span>
          <span className="fredoka font-light text-2xl uppercase">
            {showAll ? "Show less" : `View all ${total}`}
          </span>
        </button>
      </div>

      <dialog
        ref={dialog}
        onClose={() => setSelected(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-w-[90vw] rounded-2xl border-[3px] border-black bg-white p-0 shadow-[8px_8px_0_#8B2CF5] backdrop:bg-black/80"
      >
        {selected && (
          <div className="flex flex-col items-end gap-3 p-4">
            <button
              type="button"
              onClick={() => dialog.current.close()}
              className="cursor-pointer rounded-lg bg-black px-4 py-2 font-bold text-white"
            >
              Close
            </button>
            <img
              src={selected.image}
              alt={`${selected.name} certificate`}
              className="max-h-[75vh] max-w-full object-contain"
            />
          </div>
        )}
      </dialog>
    </div>
  );
}

export default Certificates;
