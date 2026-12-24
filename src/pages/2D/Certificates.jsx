import React, { useEffect, useRef, useState } from "react";
import CertificateTicket from "../../components/2D items/Ticket";
import Decor from "../../components/shapes/Decor";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAward } from "@fortawesome/free-solid-svg-icons";
import { Ribbon } from "../../components/shapes/Blobs";

function Certificates() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const certificates = [
    {
      name: "Web Development",
      year: "2026",
      issuer: "tester",
      color: "#FF6FB5",
      image: "/certificates/certificate-1.png",
    },
    {
      name: "UI/UX Design",
      year: "2026",
      issuer: "tester",
      color: "#5BE6A6",
      image: "/certificates/certificate-2.png",
    },
    {
      name: "Database",
      year: "2026",
      issuer: "tester",
      color: "#8EC5FF",
      image: "/certificates/certificate-3.png",
    },
    {
      name: "Web Development",
      year: "2026",
      issuer: "tester",
      color: "#8EC5FF",
      image: "/certificates/certificate-4.png",
    },
    {
      name: "UI/UX Design",
      year: "2026",
      issuer: "tester",
      color: "#FFFF",
      image: "/certificates/certificate-5.png",
    },
  ];

  const total = 10;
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
      <div className="grid justify-items-center gap-10 py-7 md:grid-cols-2 lg:grid-cols-3">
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
          <span className="font-['Bungee',sans-serif] text-4xl uppercase">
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
