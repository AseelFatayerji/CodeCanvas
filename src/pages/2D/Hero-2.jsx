import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import {
  faCode,
  faEarthAsia,
  faGlobe,
  faHashtag,
  faTerminal,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import DotShape from "../../components/shapes/DotShape";
import Decor from "../../components/shapes/Decor";
import BouncyView from "../../components/interactive/BouncyText";
import HeroIMage from "../../components/2D items/HeroImage";
import { CornerBlob } from "../../components/shapes/Blobs";

const TEXT_SHADOW = "[text-shadow:0.06em_0.06em_0_#8E23F8]";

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
  }, []);

  return (
    <div
      id="Hero"
      ref={root}
      className="relative overflow-x-clip pl-5 pt-10 flex h-screen w-screen md:pl-10"
    >
      <div className="pointer-events-none absolute top-0 left-0 z-0 h-full w-full overflow-hidden">
        <CornerBlob className="h-auto w-1/4 text-[#FFD84D]" />
      </div>
      {!isMobile && (
        <Decor
          className="absolute -rotate-5 ml-[33%]  bottom-20"
          loop="bob"
          delay={0.7}
          duration="5s"
        >
          <FontAwesomeIcon
            icon={faHashtag}
            className="text-[#FFD84D] text-[5rem]"
          />
        </Decor>
      )}
      <div className="justify-center flex flex-col ">
        <div className="flex text-6xl font-bold text-[#FF6FB5] hand-written">
          <h2 className="hero-line  -rotate-5 ml-25 mt-35">
            <BouncyView text="Hello, world!" />
          </h2>
          {!isMobile && (
            <>
              <Decor
                className="absolute  top-27"
                loop="bounce"
                delay={0.7}
                duration="5s"
              >
                <b className="text-[#8E23F8]  font-['Bungee',sans-serif] text-7xl  [text-shadow:4px_4px_0_#111] md:block">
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
            </>
          )}
        </div>
        <div className="text-lg md:text-4xl py-3 font-bold text-white">
          <div className="flex pl-6 md:pl-10 md:flex-row md:gap-3 w-full ">
            <h1
              className={`hero-line text-6xl select-none text-center md:text-left ${TEXT_SHADOW}`}
            >
              I'M ASEEL
            </h1>
            {!isMobile && (
              <Decor loop="bob" delay={0.9} distance="12px" className="mt-10">
                <FontAwesomeIcon
                  icon={faTerminal}
                  className="text-[#5BE6A6] text-[4rem] "
                />
              </Decor>
            )}
          </div>
          <h1
            className={`hero-line relative z-20 pointer-events-none text-pretty select-none -mt-3 text-center md:text-left ${TEXT_SHADOW}`}
          >
            SOFTWARE DEV
          </h1>
        </div>
        <div className="flex flex-col mt-15  md:flex-row">
          <div className="anim-bounce  -rotate-4 w-fit  flex flex-col items-center  justify-center hand-written md:text-lg md:mt-0">
            <h3 className="bg-[#7FB9FC] p-3 rounded-lg test-xl border-4 border-[#7FB9FC]  shadow-[5px_5px_0_#fff] w-fit text-center select-none">
              I design beautiful & functional web apps
            </h3>
            <h3 className="bg-[#7FB9FC] p-3 rounded-lg test-xl border-4 border-[#7FB9FC] -mt-1 shadow-[5px_5px_0_#fff] w-fit text-center select-none">
              that provide seamless UI/UX.
            </h3>
          </div>
          <div className="flex items-center justify-end mr-5 mt-18 gap-2 p-3 text-white border-2 border-white bg-[#05050a] rounded-xl anim-bob md:justify-start md:ml-6">
            <FontAwesomeIcon icon={faEarthAsia} className="text-4xl" />
            <div className="text-xs select-none space-grotesk">
              <h4>Based in Lebanon </h4>
              <h4>Working World Wide</h4>
            </div>
          </div>
        </div>
        {!isMobile && (
          <div className="hidden md:block absolute top-0 bottom-6 right-0 w-1/2 z-1 pointer-events-none">
            <HeroIMage />
          </div>
        )}
      </div>
    </div>
  );
}

export default Hero2D;
