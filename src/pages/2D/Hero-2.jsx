import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  faAsterisk,
  faCode,
  faEarthAsia,
  faHashtag,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DotShape from "../../components/shapes/DotShape";
import Decor from "../../components/shapes/Decor";
import BouncyView from "../../components/interactive/BouncyText";
import HeroIMage from "../../components/2D items/HeroImage";
import { CornerBlob } from "../../components/shapes/Blobs";
import Ticks from "../../components/shapes/Ticks";
import MovingEyes from "../../components/interactive/MovingEyes";

const TEXT_SHADOW = "[text-shadow:0.06em_0.06em_0_#8E23F8]";
const NOTE =
  "bg-[#7FB9FC] p-3 rounded-lg shadow-[5px_5px_0_#fff] text-center select-none";

function Hero2D({ isMobile }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        x: -200,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.25,
      });
    }, root);
    return () => ctx.revert();
  }, [isMobile]);

  const location = (
    <div className="flex items-center gap-2 p-3 text-white border-2 border-white bg-[#05050a] rounded-xl anim-bob">
      <FontAwesomeIcon icon={faEarthAsia} className="text-4xl" />
      <div className="text-xs select-none space-grotesk">
        <h4>Based in Lebanon</h4>
        <h4>Working World Wide</h4>
      </div>
    </div>
  );

  const notes = (
    <div className="anim-bounce -rotate-4 flex flex-col items-center gap-1 hand-written text-black md:text-white md:text-lg">
      <h3 className={NOTE}>I design beautiful & functional web apps</h3>
      <h3 className={NOTE}>that provide seamless UI/UX.</h3>
    </div>
  );

  return (
    <div
      id="Hero"
      ref={root}
      className="relative overflow-x-clip w-full min-h-svh -mb-40 md:mb-0 flex md:h-screen md:pl-10 md:pt-10"
    >
      <div className="pointer-events-none absolute top-0 left-0 z-0 w-[150%] md:w-full overflow-hidden">
        <CornerBlob className="h-auto w-1/4 text-[#FFD84D]" />
      </div>
      {isMobile ? (
        <div className="relative z-1 flex w-full flex-col items-center justify-center gap-8 px-5 pt-24 pb-14 text-center">
          <div className="hero-line -rotate-5 hand-written text-[#FF6FB5]">
            <BouncyView text="Hello, world!" />
          </div>
          <h1
            className={`hero-line text-[clamp(2.25rem,11vw,4rem)] -z-1 leading-tight font-bold text-white ${TEXT_SHADOW}`}
          >
            I'M ASEEL
            <br />
            SOFTWARE DEV
          </h1>
          <div className="hero-line relative h-80 w-full max-w-sm  -mt-10">
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="absolute -z-5 inset-x-6 inset-y-0 h-[95%] w-[calc(100%-3rem)] -rotate-8 fill-[#8E23F8]"
              preserveAspectRatio="none"
            >
              <path d="M112 8 C141 6 152 34 172 48 C194 64 200 88 188 110 C177 130 188 154 168 173 C148 192 124 176 101 184 C76 193 50 199 32 180 C15 162 27 138 14 117 C0 94 4 66 26 53 C47 41 46 22 66 14 C81 8 95 9 112 8 Z" />
            </svg>
            <div className="absolute inset-0 z-2">
              <div className="absolute bottom-20  left-[60%] h-[175%] aspect-3/4 -translate-x-1/2 translate-y-[24.4%]">
                <MovingEyes src="https://ik.imagekit.io/sas2seqly/portfolio/portfolio-v3.png" />
              </div>
            </div>
            <Decor
              className="absolute right-[40%] top-8"
              loop="bounce"
              delay={0.7}
            >
              <FontAwesomeIcon
                icon={faCode}
                className="text-5xl text-[#FB64B6] -rotate-12 drop-shadow-[3px_3px_0_#111]"
              />
            </Decor>
            <Decor className="absolute left-1 top-4" loop="bob" delay={0.9}>
              <FontAwesomeIcon
                icon={faHashtag}
                className="text-5xl text-[#FFD84D] -rotate-6"
              />
            </Decor>
            <Decor
              className="absolute -right-2.5 -top-28"
              loop="bob"
              delay={1.1}
            >
              <FontAwesomeIcon
                icon={faTerminal}
                className="text-4xl text-[#5BE6A6]"
              />
            </Decor>
          </div>
          <Decor className="absolute right-6 top-16" loop="rotate" delay={1}>
            <FontAwesomeIcon
              icon={faAsterisk}
              className="text-3xl text-white"
            />
          </Decor>
          <Decor
            className="absolute left-7 top-[25%]"
            loop="bounce"
            delay={1.2}
          >
            <Ticks className="h-12 w-12 rotate-270" color="#8E23F8" />
          </Decor>
          <div className=" absolute bottom-40 left-0 scale-60">{location}</div>
        </div>
      ) : (
        <div className="justify-center flex flex-col">
          <Decor
            className="absolute -rotate-5 ml-[33%] bottom-20"
            loop="bob"
            delay={0.7}
            duration="5s"
          >
            <FontAwesomeIcon
              icon={faHashtag}
              className="text-[#FFD84D] text-[5rem]"
            />
          </Decor>
          <div className="flex text-6xl font-bold text-[#FF6FB5] hand-written">
            <h2 className="hero-line -rotate-5 ml-25 mt-35">
              <BouncyView text="Hello, world!" />
            </h2>
            <Decor
              className="absolute top-27"
              loop="bounce"
              delay={0.7}
              duration="5s"
            >
              <b className="text-[#8E23F8] font-['Bungee',sans-serif] text-7xl [text-shadow:4px_4px_0_#111]">
                {"{ }"}
              </b>
            </Decor>
            <Decor
              className="absolute -rotate-5 ml-[33%] mt-10"
              loop="bob"
              delay={0.7}
              duration="5s"
            >
              <DotShape
                className="w-56 h-40 rounded-[4rem]"
                dot="#FB64B6"
                gap="16px"
              />
            </Decor>
          </div>
          <div className="text-4xl py-3 font-bold text-white">
            <div className="flex pl-10 gap-3 w-full">
              <h1 className={`hero-line text-6xl select-none ${TEXT_SHADOW}`}>
                I'M ASEEL
              </h1>
              <Decor loop="bob" delay={0.9} distance="12px" className="mt-10">
                <FontAwesomeIcon
                  icon={faTerminal}
                  className="text-[#5BE6A6] text-[4rem]"
                />
              </Decor>
            </div>
            <h1
              className={`hero-line relative z-20 pointer-events-none select-none -mt-3 ${TEXT_SHADOW}`}
            >
              SOFTWARE DEV
            </h1>
          </div>
          <div className="flex mt-15 items-start gap-6">
            {notes}
            <div className="mt-18">{location}</div>
          </div>
          <div className="absolute md:mt-0 md:top-0 md:bottom-6 right-0 w-1/2 z-1 pointer-events-none">
            <HeroIMage />
          </div>
        </div>
      )}
    </div>
  );
}

export default Hero2D;
