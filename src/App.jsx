import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./css/App.css";
import "./css/animated.css";

import {
  Hero2D,
  About2D,
  Services2D,
  Projects2D,
  Certificates,
  Testimonials,
  Contact2D,
  Banner,
  ContactMobile,
} from "./pages";
import Navbar from "./components/navbar";

import { useMediaQuery } from "react-responsive";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAsterisk } from "@fortawesome/free-solid-svg-icons";

import Decor from "./components/shapes/Decor";
import TechStacks from "./components/2D items/TechStacks";
import Process2D from "./components/2D items/Process";
import Arrow from "./components/shapes/Arrow";
import {
  CornerBlob,
  Ribbon,
  Ribbon2,
  SplashBlob,
} from "./components/shapes/Blobs";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const isMobile = useMediaQuery({ query: "(max-width: 810px)" });
  const year = new Date().getFullYear();
  const badgeWrap = useRef(null);
  const badge = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap
        .timeline({
          scrollTrigger: {
            trigger: badgeWrap.current,
            start: "top 85%",
            once: true,
          },
        })
        .fromTo(
          badge.current,
          {
            scale: 2.6,
            rotation: 28,
            opacity: 0,
            transformOrigin: "50% 50%",
            filter: "drop-shadow(0px 40px 24px rgba(0,0,0,0.35))",
          },
          {
            scale: 1,
            rotation: 7,
            opacity: 1,
            duration: 0.2,
            ease: "power4.in",
            filter: "drop-shadow(2px 3px 0px rgba(0,0,0,0.6))",
          },
        )
        .to(badge.current, {
          scaleX: 1.14,
          scaleY: 0.86,
          duration: 0.07,
          ease: "power1.out",
        })
        .to(badge.current, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.7,
          ease: "elastic.out(1.1, 0.35)",
        })
        .to(
          badge.current,
          { rotation: 0, duration: 0.9, ease: "elastic.out(1, 0.3)" },
          "<",
        );
    }, badgeWrap);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <Navbar isMobile={isMobile} />
      <main className="overflow-x-clip main-bg isolate">
        <Hero2D isMobile={isMobile} />
        <div
          className={`relative z-10 select-none ${isMobile ? "scale-50" : "scale-100"}`}
        >
          {!isMobile && (
            <Decor
              className="absolute -rotate-10 -right-5 -bottom-35 z-20 scale-70 md:scale-100"
              loop="bounce"
              delay={1}
              duration="5s"
            >
              <FontAwesomeIcon
                icon={faAsterisk}
                className=" text-9xl text-[#FFD84D] drop-shadow-[4px_4px_0_#111] aria-hidden=true md:block"
              />
            </Decor>
          )}
        </div>

        <div className="mx-3 md:mx-10 mb-5 relative z-1">
          <About2D isMobile={isMobile} />
        </div>

        <div className="relative z-2">
          <div className="absolute pointer-events-none -top-35 -left-10 w-[75%] -z-2 ">
            <Ribbon className="text-blue-300 " />
          </div>
          <div className="z-3">
            <Certificates isMobile={isMobile} />
          </div>
        </div>
        <div
          className={`relative z-10 select-none fredoka ${isMobile ? "flex justify-end -mt-30 pr-3 pointer-events-none" : "scale-70"}`}
          ref={badgeWrap}
        >
          <svg
            ref={badge}
            viewBox={isMobile ? "40 40 170 170" : "0 0 150 150"}
            xmlns="http://www.w3.org/2000/svg"
            overflow="visible"
            className={
              isMobile
                ? "w-28 shrink-0"
                : "absolute -left-95 -top-40 -translate-y-1/2 -rotate-12 z-30 w-44 md:w-56"
            }
          >
            <polygon
              points="125,45 141.82323793166384,62.21482129121056 165,55.7179676972449 170.9619407771256,79.03805922287441 194.28203230275508,85 187.78517870878943,108.17676206833615 205,125 187.78517870878943,141.82323793166384 194.2820323027551,165 170.9619407771256,170.9619407771256 165.00000000000003,194.28203230275508 141.82323793166387,187.78517870878943 125,205 108.17676206833617,187.78517870878943 85.00000000000001,194.2820323027551 79.03805922287444,170.96194077712562 55.717967697244916,165.00000000000003 62.214821291210576,141.8232379316639 45,125.00000000000001 62.214821291210555,108.17676206833617 55.71796769724487,85.00000000000006 79.03805922287441,79.03805922287441 84.99999999999997,55.717967697244916 108.1767620683361,62.214821291210576"
              className="fill-[#FFD84D] stroke-black"
              strokeWidth="2"
            />
            <text
              x="100"
              y="140"
              textAnchor="middle"
              className="sedgwick-ave-regular fill-black -rotate-12"
              fontSize="30"
              fontWeight="900"
            >
              100%
            </text>
            <text
              x="100"
              y="170"
              textAnchor="middle"
              className="sedgwick-ave-regular fill-black -rotate-12"
              fontSize="26"
              fontWeight="900"
            >
              HUMAN
            </text>
          </svg>
        </div>
        <div className="mx-3 md:mx-10 border-2 border-gray-600 rounded-4xl bg-[#FF6FB5] flex flex-col md:flex-row relative z-3">
          <Services2D isMobile={isMobile} />
          <div
            className={` absolute pointer-events-none m-2 self-center bg-black rounded-2xl ${isMobile ? " w-[80%] h-1.5 top-[25%]" : "left-[30%] w-1.5 h-[80%]"}`}
          />
          <Projects2D isMobile={isMobile} />
        </div>
        {!isMobile && (
          <div className="relative z-3">
            <Decor
              className="absolute -top-140 -rotate-8 w-fit z-20 scale-70 md:scale-100 md:right-15"
              loop="bob"
              inView
              delay={0.8}
              duration="4.5s"
            >
              <div className="relative space-grotesk  flex flex-col items-center justify-center gap-2 z-2">
                <h3 className="bg-[#141414] text-white py-2 px-4 rounded-lg border-4 border-[#141414] shadow-[4px_4px_0_#fff] w-fit text-center">
                  A Few Projects
                </h3>
                <h3 className="bg-[#141414] text-white py-2 px-3 -mt-2.5 rounded-lg border-4 border-[#141414] shadow-[4px_4px_0_#fff] w-fit text-center">
                  I'm Proud of.
                </h3>
                <div className="absolute z-10 top-5 -right-22 rotate-55">
                  <Arrow
                    direction="left"
                    flipY
                    flipX
                    curves={1}
                    size={200}
                    color="white"
                  />
                </div>
              </div>
            </Decor>
            <div className="absolute pointer-events-none -top-75 right-0 size-15 rounded-full z-5 rotate-10 bg-[#5BE6A6]" />
          </div>
        )}
        <div className="mx-3 md:mx-10 my-5 flex flex-col md:flex-row justify-evenly gap-5 relative z-2">
          <div className="w-full md:w-3/4">
            <Process2D isMobile={isMobile} />
          </div>
          <div className="w-full min-w-0 md:w-1/4 overflow-hidden">
            <TechStacks isMobile={isMobile} />
          </div>
          <div className="absolute pointer-events-none -top-75 -right-20 w-2/3 -z-6 rotate-10">
            <SplashBlob className="text-[#5BE6A6]" />
          </div>
        </div>
        <div className="relative z-3 ">
          <div className="absolute pointer-events-none -top-20 left-0 w-[80%] -z-4">
            <Ribbon2 className={"text-[#FF6FB5]"} />
          </div>
          <Testimonials isMobile={isMobile} />
        </div>
        <div className="mx-3 md:mx-10 my-5  relative z-3">
          {isMobile ? <ContactMobile isMobile={isMobile}/>: <Contact2D />}
        </div>
        <div className="items-center justify-evenly relative z-3">
          <Banner isMobile={isMobile} />
        </div>
        <footer className="w-full h-20 bg-black/30 flex items-center justify-center select-none fredoka relative z-4">
          <p className="text-gray-400 text-sm px-4 text-center">
            &copy; {year} Aseel Fatayerji. All rights reserved.
          </p>
          <div className="absolute bottom-0 -right-25 md:right-0 pointer-events-none">
            <CornerBlob
              className={"text-[#8E23F8] w-2/3 md:w-full rotate-180 -z-2"}
            />
          </div>
        </footer>
      </main>
    </>
  );
}
export default App;
