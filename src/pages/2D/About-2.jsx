import { motion } from "framer-motion";
import { CornerBlob } from "../../components/shapes/Blobs";
import Decor from "../../components/shapes/Decor";

const TAGS = [
  ["Creative", "#FF6FB5", "-rotate-3"],
  ["Hardworking", "#5BE6A6", "rotate-2"],
  ["Always Learning", "#FFFF", "-rotate-1"],
];

const CODE = [
  [
    [0, 30, "#B77BFF"],
    [4, 42, "#5BE6A6"],
  ],
  [
    [10, 52, "#FF6FB5"],
    [4, 24, "#fff"],
  ],
  [
    [10, 36, "#3DA9FC"],
    [4, 46, "#B77BFF"],
  ],
  [[20, 62, "#fff"]],
  [
    [20, 28, "#FFD84D"],
    [4, 34, "#FF6FB5"],
  ],
  [[10, 44, "#B77BFF"]],
  [[0, 22, "#3DA9FC"]],
];

function AboutMe({ isMobile }) {
  return (
    <section className="border-2 border-gray-600 rounded-4xl bg-[#8E23F8] relative overflow-hidden w-full z-1 select-none ">
      <div className="absolute -bottom-10 -right-4 -z-10 w-[50%] rotate-180 ">
        <CornerBlob className="text-[#6B12C9] overflow-hidden" />
      </div>
      <div className="grid items-center gap-8 p-8 md:grid-cols-[1fr_auto_1fr] md:p-12 relative">
        <div>
          <h2 className="flex items-center gap-3 text-6xl text-white [text-shadow:4px_4px_0_#111]">
            About Me
          </h2>
          <p className="mt-4 space-grotesk max-w-md text-lg font-medium leading-relaxed text-white">
            I’m Aseel, a passionate software developer who loves turning ideas
            into interactive and impactful digital experiences.
          </p>
          <ul className="mt-6 flex flex-wrap gap-3 space-grotesk justify-end-safe px-3">
            {TAGS.map(([label, bg, tilt]) => (
              <li
                key={label}
                className={`${tilt} rounded-lg border-[3px] border-[#111] px-4 py-1.5 text-sm font-bold text-[#111] shadow-[3px_3px_0_#111] transition-transform hover:-translate-y-1 hover:rotate-0`}
                style={{ backgroundColor: bg }}
              >
                {label}
              </li>
            ))}
          </ul>
        </div>

        {!isMobile && (
          <>
            <Decor
              className="absolute left-[40%] bottom-30"
              loop="bob"
              delay={0.7}
              duration="5s"
            >
              <span
                aria-hidden="true"
                className="hidden rotate-6 font-['Bungee',sans-serif] text-7xl text-white [text-shadow:4px_4px_0_#111] md:block"
              >
                {"{ }"}
              </span>
            </Decor>

            <Decor
              className="absolute right-1/8 top-20"
              loop="bob"
              delay={0.7}
              duration="5s"
            >
              <motion.div
                aria-hidden="true"
                className="relative mx-auto w-full min-w-sm"
                initial={{ rotate: 6, y: 30, opacity: 0 }}
                whileInView={{ rotate: -10, y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 120, damping: 12 }}
              >
                <div className="rounded-2xl border-4 border-white bg-[#0D0D14] p-4 shadow-[-8px_8px_0_#111]">
                  <div className="mb-4 flex gap-1.5">
                    {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                      <span
                        key={c}
                        className="h-3 w-3 rounded-full"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                  <div className="space-y-2.5">
                    {CODE.map((line, i) => (
                      <div key={i} className="flex">
                        {line.map(([gap, width, c], j) => (
                          <span
                            key={j}
                            className="h-2 rounded-full"
                            style={{
                              marginLeft: `${gap}%`,
                              width: `${width}%`,
                              backgroundColor: c,
                            }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
                <motion.svg
                  viewBox="0 0 40 50"
                  className="absolute -bottom-6 -right-2 h-20 w-16 fill-white stroke-[#111] stroke-3"
                  strokeLinejoin="round"
                  animate={{ x: [0, -8, 0], y: [0, -8, 0] }}
                  transition={{
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <path d="M4 3 L37 30 L23 31 L31 45 L22 48 L15 34 L5 43 Z" />
                </motion.svg>
              </motion.div>
            </Decor>
          </>
        )}
      </div>
    </section>
  );
}

export default AboutMe;
