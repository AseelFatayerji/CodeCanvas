import React from "react";
import { motion } from "framer-motion";

import Arrow from "../shapes/Arrow";
import Squiggle from "../shapes/Squiggle";
import Decor from "../shapes/Decor";
import ScrollVelocity from "../interactive/ScrollingImage";

import {
  faAndroid,
  faBootstrap,
  faCss3,
  faGithub,
  faHtml5,
  faJava,
  faJs,
  faNodeJs,
  faNpm,
  faPhp,
  faPython,
  faReact,
} from "@fortawesome/free-brands-svg-icons";
import { Font } from "three-stdlib";
import { faTerminal } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const slideIn = {
  hidden: { x: -200, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function TechStacks({ isMobile }) {
  const first_line = [
    { icon: faNodeJs, color: "#3C873A" },
    { icon: faReact, color: "#61DBFB" },
    { icon: faPhp, color: "#8892be" },
    { icon: faCss3, color: "#2965f1" },
    { icon: faJava, color: "#ED8B00" },
    { icon: faGithub, color: "#ffffff" },
    { icon: faJs, color: "#f0db4f" },
    { icon: faHtml5, color: "#f06529" },
    { icon: faNpm, color: "#cb3837" },
    { icon: faPython, color: "#FFE873" },
    { icon: faAndroid, color: "#A4C639" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/mysql.png" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/microsoftsql.png" },
  ];

  const second_line = [
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/blender.png" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/illustrator.png" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/photoshop.png" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/figma.png" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/canva.png" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/blockbench.png" },
    { img: "https://ik.imagekit.io/sas2seqly/portfolio/MongoDB.png" },
    { icon: faBootstrap, color: "#8312FA" },
  ];
  return (
    <div className="flex flex-col justify-between ">
      <motion.div
        className=" flex px-5 pb-8 mb-10 "
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div
          variants={slideIn}
          className=" flex p-5 items-center justify-start gap-3 md:gap-5 -rotate-3 text-3xl md:text-5xl hand-written"
        >
          <span>Tech Stacks</span>

          <Decor
            loop="bob"
            inView
            delay={0.8}
            duration="3.8s"
            draggable={!isMobile}
          >
            <FontAwesomeIcon
              icon={faTerminal}
              className=" text-3xl md:text-4xl text-green-400"
            />
          </Decor>
        </motion.div>
      </motion.div>
      <div className="-mt-10">
        <ScrollVelocity
          rows={[first_line, second_line]}
          velocity={60}
          itemSize={isMobile ? 45 : 50}
          gap={isMobile ? 25 : 40}
          fadeEdges
          draggable
          pauseOnHover
          skewWithVelocity={8}
        />
      </div>
    </div>
  );
}

export default TechStacks;
