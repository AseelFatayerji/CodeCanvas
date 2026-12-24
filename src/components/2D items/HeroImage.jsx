import {
  faAsterisk,
  faCircleNotch,
  faCode,
  faPlus,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { motion } from "framer-motion";
import DotShape from "../shapes/DotShape";
import TerminalBadge from "../shapes/TerminalBadge";
import Ticks from "../shapes/Ticks";
import Decor from "../shapes/Decor";
import MovingEyes from "../interactive/MovingEyes";

function HeroIMage() {
  return (
    <div className="relative flex h-full min-h-112 w-full items-center justify-center">
      <motion.svg
        viewBox="0 0 200 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute h-[92%] w-[90%] left-40 -rotate-8 overflow-visible fill-[#8E23F8]"
        initial={{ scale: 0.05, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          scale: { type: "spring", stiffness: 120, damping: 14 },
          opacity: { duration: 0.3 },
        }}
      >
        <path d="M112 8 C141 6 152 34 172 48 C194 64 200 88 188 110 C177 130 188 154 168 173 C148 192 124 176 101 184 C76 193 50 199 32 180 C15 162 27 138 14 117 C0 94 4 66 26 53 C47 41 46 22 66 14 C81 8 95 9 112 8 Z" />
        <circle cx="186" cy="24" r="7" />
        <circle cx="197" cy="42" r="3" />
        <circle cx="10" cy="180" r="5" />
      </motion.svg>
      <Decor
        className="absolute rotate-45 right-25 top-25"
        loop="bob"
        delay={0.5}
      >
        <DotShape className="h-24 w-24" dot="#5BE6A6" dotSize="2px" gap="14px" />
      </Decor>
      <Decor
        className="absolute bottom-5 left-30 z-2"
        loop="bob"
        delay={0.6}
        duration="5s"
      >
        <DotShape
          className="h-28 w-27"
          dot="#ffff"
          dotSize="2px"
          gap="14px"
        />
      </Decor>
      <div className="absolute -bottom-8 left-[46%] z-1 h-[175%] aspect-3/4 -translate-x-1/2 translate-y-[24.4%]">
        <MovingEyes src="https://ik.imagekit.io/sas2seqly/portfolio/portfolio-v3.png" />
      </div>
      <Decor
        className="absolute bottom-16 right-3 z-20 -rotate-6"
        loop="bob"
        delay={0.8}
        duration="4.5s"
      >
        <TerminalBadge className="w-64" />
      </Decor>
      <Decor
        className="absolute rotate-25 bottom-20 right-16 z-20"
        loop="rotate"
        delay={0.9}
      >
        <FontAwesomeIcon icon={faPlus} className="text-2xl text-[#FB64B6]" />
      </Decor>
      <Decor
        className="absolute rotate-25 left-16 top-[45%] z-20"
        loop="rotate"
        delay={1}
        duration="5s"
      >
        <FontAwesomeIcon icon={faCircleNotch} className="text-6xl text-white " />
      </Decor>
      <Decor
        className="absolute right-1/3 top-35 z-20"
        loop="rotate"
        delay={1.1}
        duration="3s"
      >
        <FontAwesomeIcon icon={faAsterisk} className="text-3xl text-white" />
      </Decor>
      <Decor
        className="absolute left-[25%] top-[20%] z-20"
        loop="bounce"
        delay={1.2}
      >
        <Ticks className="h-16 w-16 rotate-270 " color="#8E23F8" />
      </Decor>
      <Decor
        className="absolute left-46 top-[58%] z-20"
        loop="bob"
        delay={1.3}
        duration="2.8s"
      >
        <Ticks className="size-12 -rotate-45 " color="#75fffd" />
      </Decor>
      <Decor
        className="absolute right-12  top-56 z-20"
        loop="bob"
        delay={1.4}
        duration="3.5s"
      >
        <FontAwesomeIcon
          icon={faCode}
          className="text-[#FB64B6] text-[5rem] -rotate-15 drop-shadow-[4px_4px_0_#111] aria-hidden=true md:block"
        />
      </Decor>
    </div>
  );
}

export default HeroIMage;
