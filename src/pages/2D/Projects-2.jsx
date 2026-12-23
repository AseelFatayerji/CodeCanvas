import axios from "axios";
import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import Project2D from "../../components/2D items/Project-2";
import {
  faBookAtlas,
  faBurger,
  faCloudSun,
  faMoneyBill,
} from "@fortawesome/free-solid-svg-icons";
import Ticks from "../../components/shapes/Ticks";
import Arrow from "../../components/shapes/Arrow";
import Decor from "../../components/shapes/Decor";

gsap.registerPlugin(ScrollTrigger);

const EXCLUDED = ["CodeCanvas", "Hotel Comission"];

function Projects2D({ isMobile }) {
  const [prjs, setPrjs] = useState([]);
  const [loading, setLoading] = useState(true);
  const grid = useRef(null);
  const username = "AseelFatayerji";
  const icons = [faBurger, faCloudSun, faBookAtlas];
  const colors = ["#A66BFF", "#8EC5FF", "#5BE6A6"];

  useEffect(() => {
    axios
      .get(`https://api.github.com/users/${username}/repos?type=public`)
      .then((res) => {
        setPrjs(
          res.data
            .map((repo) => ({
              name: repo.name.replace(/-/g, " "),
              repo: repo.name,
              link: repo.html_url,
              disc: repo.description,
              demo: "https://aseelfatayerji.github.io/" + repo.name,
            }))
            .filter((project) => !EXCLUDED.includes(project.name)),
        );
      })
      .catch((err) => console.error("Error fetching repos:", err))
      .finally(() => setLoading(false));
  }, []);

  useLayoutEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".project-card");
      if (!cards.length) return;

      const box = grid.current.getBoundingClientRect();
      const centerX = box.left + box.width / 2;
      const topY = cards[0].getBoundingClientRect().top;

      cards.forEach((card) => {
        const r = card.getBoundingClientRect();
        gsap.set(card, {
          x: centerX - (r.left + r.width / 2),
          y: topY - r.top,
          rotation: gsap.utils.random(-12, 12),
          scale: 0.92,
        });
      });

      gsap.to(cards, {
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: grid.current,
          start: "top 80%",
          once: true,
        },
      });
    }, grid);

    return () => ctx.revert();
  }, [loading]);

  return (
    <section id="Projects" className="-mt-9 text-black">
      <div className="relative ">
        {!isMobile && (
          <>
            <motion.h2
              className="font-bold text-3xl pl-10 select-none md:text-5xl md:block hidden"
              initial={{ x: -200, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              SELECTED WORK
            </motion.h2>
          </>
        )}

      </div>

      <div
        ref={grid}
        className="grid grid-flow-col auto-cols-[minmax(14rem,1fr)] gap-5 overflow-x-auto px-6 pt-4 pb-6 md:px-10"
      >
        {prjs.map((project, index) => (
          <div className="project-card mt-5" key={project.name}>
            <Project2D
              name={project.name}
              repo={project.repo}
              link={project.link}
              disc={project.disc}
              demo={project.demo}
              color={colors[index % colors.length]}
              icon={icons[index % icons.length]}
            />
          </div>
        ))}
        {/* <div className="project-card">
          <Project2D
            name={"Beadazzle Studio"}
            repo={"//"}
            link={"//"}
            disc={
              "A fully functional e-commerce website for a handmade bead charm business, built with React, Tailwind CSS, and Firebase."
            }
            demo={"//"}
            icon={faMoneyBill}
          />
        </div> */}
      </div>
      {isMobile && (
        <motion.div
          className="w-full py-2 text-center overflow-hidden"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.h2
            className="font-bold text-4xl select-none w-full text-white [text-shadow:0.05em_0.05em_0_#000]"
            variants={{
              hidden: { x: -200, opacity: 0 },
              show: { x: 0, opacity: 1 },
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            SELECTED WORK
          </motion.h2>
        </motion.div>
      )}
    </section>
  );
}

export default memo(Projects2D);