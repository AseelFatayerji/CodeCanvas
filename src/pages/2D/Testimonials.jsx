import { faStar, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { PuddleBlob, SplashBlob } from "../../components/shapes/Blobs";

const photo = (id) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=140&h=140&fit=crop&auto=format`;

const INK = "border-[3px] border-[oklch(0.16_0.02_60)]";
const COLORS = ["#FF6FB5", "#5BE6A6", "#B77BFF", "#FFFFFF"];

function Testimonials() {
  const [REVIEWS, setReviews] = useState([]);
  const [avg, setAvg] = useState(0);
  useEffect(() => {
    const api = axios.create({
      baseURL: "https://api.showtrust.to/v1",
      headers: {
        "x-showtrust-account-id": import.meta.env.VITE_SHOWTRUST_ACCOUNT_ID,
        "x-api-key": import.meta.env.VITE_SHOWTRUST_API_KEY,
      },
    });

    async function load() {
      const projects = await api.get("/projects");
      const projectId = projects.data.data?.[0]?._id;
      if (!projectId) {
        console.warn("No ShowTrust project found", projects.data);
        return;
      }

      const res = await api.get(`/projects/${projectId}/testimonials`, {
        params: { limit: 100 },
      });
      const items = res.data.data?.items ?? [];
      setAvg(
        items
          .filter((t) => t.status !== "demo")
          .reduce((sum, t) => sum + (t.rating ?? 0), 0) / items.length,
      );
      setReviews(
        items
          .filter((t) => t.status !== "demo")
          .map((t, i) => ({
            id: t._id,
            name: t.authorName,
            role: [t.authorRole, t.authorCompany].filter(Boolean).join(", "),
            quote: t.text,
            rating: t.rating ?? 0,
            avatar: t.authorAvatar,
            tag: t.tags?.[0] ?? "Software",
            img: t.authorAvatar?.split("/").pop()?.split("?")[0],
            color: COLORS[i % COLORS.length],
          })),
      );
    }

    load().catch((err) =>
      console.error(
        "Error fetching reviews:",
        err.response?.data ?? err.message,
      ),
    );
  }, []);

  return (
    <div className="overflow-hidden relative rounded-4xl border-2 border-gray-600 bg-[#FFD84D] z-1 mx-3 md:mx-10">
      <div className="absolute -top-10 -left-40 -z-4">
        <SplashBlob className={"w-[200%] text-[#FFC53D]"} />
      </div>
      <section
        aria-label="Neo-brutalist review card demo"
        className="w-full  text-[oklch(0.16_0.02_60)] antialiased"
      >
        <div className="grid  gap-[clamp(20px,3vw,30px)] p-[clamp(22px,3vw,56px)] ">
          <header className="relative flex justify-between">
            <h2 className=" text-[clamp(30px,6vw,60px)] font-black uppercase leading-[0.96] tracking-[-0.045em] [text-shadow:4px_4px_0_oklch(1_0_59)]">
              Real people.
              <br />
              Real loud.
            </h2>
            <span
              aria-hidden="true"
              className={`${INK} md:scale-100 scale-80 inline-block w-fit h-fit -rotate-4 rounded-[10px] bg-[oklch(0.86_0.19_145)] px-4 py-2 text-md font-extrabold shadow-[4px_4px_0_oklch(0.16_0.02_60)]`}
            >
              {avg.toFixed(1)} <FontAwesomeIcon icon={faStar} /> avg
            </span>
          </header>

          <div className="flex gap-[clamp(18px,2.4vw,26px)] overflow-hidden fredoka">
            {REVIEWS.map((r, i) => (
              <motion.figure
                key={r.name}
                tabIndex={0}
                initial={{ opacity: 0, y: -24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.07,
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ backgroundColor: r.color }}
                className={`${INK}  w-72 shrink-0  relative grid cursor-pointer content-start gap-3.5 rounded-[14px] px-5 pb-6 my-4 pt-5.5 shadow-[6px_6px_0_oklch(0.16_0.02_60)] transition-[translate,box-shadow] duration-150 hover:-translate-0.5 hover:shadow-[8px_8px_0_oklch(0.16_0.02_60)] active:translate-1.5 active:shadow-none`}
              >
                <div className="flex items-center gap-2 ">
                  <span aria-hidden="true">
                    {Array.from({ length: r.rating }, (_, starIndex) => (
                      <FontAwesomeIcon
                        key={`filled-${starIndex}`}
                        icon={faStar}
                      />
                    ))}
                    <span className="opacity-25">
                      {Array.from({ length: 5 - r.rating }, (_, starIndex) => (
                        <FontAwesomeIcon
                          key={`empty-${starIndex}`}
                          icon={faStar}
                        />
                      ))}
                    </span>
                  </span>
                  <b>{r.rating.toFixed(1)}</b>
                </div>
                <blockquote className="font-semibold leading-snug">
                  {r.quote}
                </blockquote>
                <figcaption className="flex items-center gap-3 text-sm text-[oklch(0.36_0.02_60)]">
                  {r.avatar ? (
                    <img
                      src={r.avatar}
                      alt={`Portrait of ${r.name}`}
                      loading="lazy"
                      decoding="async"
                      className={`${INK} h-12 w-12 shrink-0 rounded-full object-cover`}
                    />
                  ) : (
                    <div
                      className={`${INK} grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black text-white text-xl`}
                    >
                      <FontAwesomeIcon icon={faUser} />
                    </div>
                  )}
                  <span>
                    <b className="block text-[oklch(0.16_0.02_60)]">{r.name}</b>
                    {r.role}
                  </span>
                </figcaption>
                <span className="justify-self-start space-grotesk rounded-md bg-[oklch(0.16_0.02_60)] px-2 py-1 text-xs font-extrabold text-white">
                  {r.tag}
                </span>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Testimonials;
