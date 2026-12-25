import { faStar, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { SplashBlob } from "../../components/shapes/Blobs";

const INK = "border-[3px] border-[oklch(0.16_0.02_60)]";
const COLORS = ["#FF6FB5", "#5BE6A6", "#B77BFF", "#FFFFFF"];
const SPEED = 40;

function Testimonials() {
  const [reviews, setReviews] = useState([]);
  const [avg, setAvg] = useState(0);
  const track = useRef(null);
  const hovering = useRef(false);
  const drag = useRef(null);
  const resumeAt = useRef(0);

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
      if (!projectId) return;

      const res = await api.get(`/projects/${projectId}/testimonials`, {
        params: { limit: 100 },
      });
      const items = (res.data.data?.items ?? []).filter(
        (t) => t.status !== "demo",
      );

      setAvg(
        items.length
          ? items.reduce((sum, t) => sum + (t.rating ?? 0), 0) / items.length
          : 0,
      );
      setReviews(
        items.map((t, i) => ({
          id: t._id,
          name: t.authorName,
          role: [t.authorRole, t.authorCompany].filter(Boolean).join(", "),
          quote: t.text,
          rating: t.rating ?? 0,
          avatar: t.authorAvatar,
          tag: t.tags?.[0] ?? "Software",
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

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    let frame;
    let last = performance.now();
    let position = el.scrollLeft;
    let direction = 1;

    const tick = (now) => {
      const max = el.scrollWidth - el.clientWidth;
      const step = (Math.min(now - last, 50) / 1000) * SPEED;
      last = now;

      if (
        hovering.current ||
        drag.current ||
        now < resumeAt.current ||
        max <= 0
      ) {
        position = el.scrollLeft;
      } else {
        position = Math.max(0, Math.min(max, position + step * direction));
        el.scrollLeft = position;
        if (position >= max) direction = -1;
        if (position <= 0) direction = 1;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reviews]);

  const pauseBriefly = () => {
    resumeAt.current = performance.now() + 2500;
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, left: e.currentTarget.scrollLeft };
  };

  const onPointerMove = (e) => {
    if (!drag.current) return;
    e.currentTarget.scrollLeft =
      drag.current.left - (e.clientX - drag.current.x);
  };

  const endDrag = () => {
    drag.current = null;
    pauseBriefly();
  };

  return (
    <div className="overflow-hidden relative rounded-4xl border-2 border-gray-600 bg-[#FFD84D] z-1 mx-3 md:mx-10">
      <div className="absolute -top-10 -left-40 -z-4">
        <SplashBlob className="w-[200%] text-[#FFC53D]" />
      </div>
      <section
        aria-label="Testimonials"
        className="w-full text-[oklch(0.16_0.02_60)] antialiased"
      >
        <div className="grid grid-cols-1 gap-5 p-[clamp(22px,3vw,56px)]">
          <header className="flex justify-between gap-3">
            <h2 className="text-[clamp(30px,6vw,60px)] font-black uppercase leading-[0.96] tracking-[-0.045em] [text-shadow:4px_4px_0_oklch(1_0_59)]">
              Real people.
              <br />
              Real loud.
            </h2>
            <span
              className={`${INK} inline-block w-fit h-fit shrink-0 -rotate-4 rounded-[10px] bg-[oklch(0.86_0.19_145)] px-4 py-2 font-extrabold shadow-[4px_4px_0_oklch(0.16_0.02_60)]`}
            >
              {avg.toFixed(1)} <FontAwesomeIcon icon={faStar} /> avg
            </span>
          </header>

          <div
            ref={track}
            onPointerEnter={(e) =>
              (hovering.current = e.pointerType === "mouse")
            }
            onPointerLeave={() => (hovering.current = false)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onTouchStart={() => (resumeAt.current = Infinity)}
            onTouchEnd={pauseBriefly}
            onTouchCancel={pauseBriefly}
            className="flex min-w-0 cursor-grab gap-6 overflow-x-auto px-1 pb-3 select-none fredoka active:cursor-grabbing [scrollbar-width:none]"
          >
            {reviews.map((r) => (
              <motion.figure
                key={r.id}
                initial={{ opacity: 0, y: -24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ backgroundColor: r.color }}
                className={`${INK} my-2 grid w-[80%] max-w-72 shrink-0 content-start gap-3.5 rounded-[14px] px-5 pt-5 pb-6 shadow-[6px_6px_0_oklch(0.16_0.02_60)]`}
              >
                <div className="flex items-center gap-2">
                  <span aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => (
                      <FontAwesomeIcon
                        key={i}
                        icon={faStar}
                        className={i < r.rating ? "" : "opacity-25"}
                      />
                    ))}
                  </span>
                  <b>{r.rating.toFixed(1)}</b>
                </div>
                <blockquote className="font-semibold leading-snug wrap-break-word">
                  {r.quote}
                </blockquote>
                <figcaption className="flex items-center gap-3 text-sm text-[oklch(0.36_0.02_60)]">
                  {r.avatar ? (
                    <img
                      src={r.avatar}
                      alt={`Portrait of ${r.name}`}
                      draggable={false}
                      loading="lazy"
                      className={`${INK} h-12 w-12 shrink-0 rounded-full object-cover`}
                    />
                  ) : (
                    <div
                      className={`${INK} grid h-12 w-12 shrink-0 place-items-center rounded-full bg-black text-white text-xl`}
                    >
                      <FontAwesomeIcon icon={faUser} />
                    </div>
                  )}
                  <span className="min-w-0">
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
