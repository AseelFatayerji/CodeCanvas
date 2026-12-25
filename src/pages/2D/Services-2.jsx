import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCubes, faDatabase, faLaptopCode } from "@fortawesome/free-solid-svg-icons";
import { faUikit } from "@fortawesome/free-brands-svg-icons";
import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  { name: "Web Development", cmd: "web", icon: faLaptopCode, disc: "Scalable, quick web apps with robust back ends and friendly front ends." },
  { name: "UI/UX Design", cmd: "design", icon: faUikit, disc: "Simple, user-centered interfaces." },
  { name: "Database", cmd: "database", icon: faDatabase, disc: "Database design, optimization, and administration experience." },
  { name: "3D Modeling", cmd: "model", icon: faCubes, disc: "Cartoonish, low-poly assets for games and interactive experiences." },
];

function Services2D() {
  const root = useRef(null);
  const [open, setOpen] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", once: true } })
        .from(".service-title", { x: -200, opacity: 0, duration: 0.8, ease: "power3.out" })
        .from(".service-item", { y: 80, opacity: 0, duration: 0.7, ease: "power3.out", stagger: 0.2 }, "-=0.2");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div id="Services" ref={root} className="w-full md:w-[50%] p-5 md:p-10 flex flex-col text-black select-none">
      <h2 className="service-title text-3xl md:text-5xl [text-shadow:4px_4px_0_oklch(1_0_59)]">WHAT I DO</h2>
      <ul className="flex flex-col gap-5 mt-8">
        {services.map((service) => (
          <li key={service.name} className="service-item md:w-[80%]">
            <button
              type="button"
              onClick={() => setOpen(open === service.cmd ? null : service.cmd)}
              aria-expanded={open === service.cmd}
              className="group flex w-full cursor-pointer items-center gap-4 text-left"
            >
              <span className="flex size-14 md:size-20 shrink-0 items-center justify-center rounded-full bg-black transition-transform group-hover:-rotate-12">
                <FontAwesomeIcon icon={service.icon} className="text-2xl md:text-3xl text-white" />
              </span>
              <span className="text-xl md:text-2xl font-extrabold fredoka">{service.name}</span>
              <span aria-hidden="true" className="ml-auto text-3xl font-black">
                {open === service.cmd ? "−" : "+"}
              </span>
            </button>
            {open === service.cmd && (
              <div className="mt-2 rounded-lg border-[3px] border-black bg-[#141414] p-3 font-mono text-sm text-white shadow-[5px_5px_0_#000]">
                <p className="text-[#5BE6A6]">&gt; aseel.run("{service.cmd}")</p>
                <p className="mt-1">{service.disc}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Services2D;