import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAsterisk,
  faCubes,
  faDatabase,
  faLaptopCode,
  faMobileScreenButton,
} from "@fortawesome/free-solid-svg-icons";
import { faUikit } from "@fortawesome/free-brands-svg-icons";
import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Services2D({ isMobile }) {
  const root = useRef(null);

  const services = [
    {
      name: "Web Development",
      icon: faLaptopCode,
      disc: "Scalable, and quick web apps with robust back-end architectures and user-friendly front-end interfaces.",
      color: "text-blue-300",
    },
    {
      name: "UI/UX Design",
      icon: faUikit,
      disc: "Simple, user-centered interfaces.",
      color: "text-[#5BE6A6]",
    },
    {
      name: "Database",
      icon: faDatabase,
      disc: "Database design, optimization, and administration experience.",
      color: "text-purple-300",
    },
    {
      name: "3D Modeling",
      icon: faCubes,
      disc: "Creatingcartoonish and low-poly assets for games, and interactive experiences.",
      color: "text-[#2F6BFF]",
    },
  ];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 70%",
          once: true,
        },
      });

      tl.from(".service-title", {
        x: -200,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.25,
      }).from(
        ".service-item",
        {
          y: 80,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.2,
        },
        "-=0.2",
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      id="Services"
      ref={root}
      className="w-[50%] p-10 flex text-black select-none flex-col "
    >
      <div className="justify-start">
        <h2 className="service-title text-3xl md:text-5xl select-none">
          WHAT I DO
        </h2>
      </div>
      <ul className="flex flex-col gap-5 mt-8">
        {services.map((service) => (
          <li
            key={service.name}
            className="service-item grid grid-cols-[auto_1fr] items-center gap-x-4 md:w-[80%]"
          >
            <span className="flex size-20 items-center justify-center rounded-full bg-black">
              <FontAwesomeIcon
                icon={service.icon}
                className={`text-3xl text-white`}
              />
            </span>

            <h3 className="justify-self-start px-2 py-1 text-xl md:text-2xl font-extrabold font-sans">
              {service.name}
            </h3>
            {/* <p className="col-start-2 max-w-prose text-base md:text-lg leading-snug text-black text-pretty">
              {service.disc}
            </p> */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Services2D;
