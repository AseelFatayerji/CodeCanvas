import { memo, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const EYES = [
  { left: 57, top: 39.7, w: 4, h: 3, pupil: 1.9 },
  { left: 65.7, top: 40.5, w: 4.8, h: 4, pupil: 2 },
];

const SPRING = { stiffness: 420, damping: 32, mass: 0.6 };

const clamp = (value) => Math.max(-1, Math.min(1, value));

const REST_L = { x: -0.7, y: 0.8 };
const REST_R = { x: -0.9, y: 0.8 };

function MovingEyes({
  src,
  eyes = EYES,
  whiteColor = "#ffffff",
  pupilColor = "#141414",
  travel = 1.2,
  upTravel = 0.2,
  sensitivity = 6,
  debug = false,
}) {
  const box = useRef(null);
  const rawLX = useMotionValue(0);
  const rawLY = useMotionValue(0);
  const rawRX = useMotionValue(0);
  const rawRY = useMotionValue(0);

  const pupils = [
    { x: useSpring(rawLX, SPRING), y: useSpring(rawLY, SPRING) },
    { x: useSpring(rawRX, SPRING), y: useSpring(rawRY, SPRING) },
  ];

  useEffect(() => {
    const eyeLine = eyes.reduce((sum, e) => sum + e.top, 0) / eyes.length / 100;
    const eyeCenter =
      eyes.reduce((sum, e) => sum + e.left, 0) / eyes.length / 100;

    const look = (left, right, r) => {
      const move = (eye, dir, mx, my, factorX, factorY) => {
        const reachX = (eye.w / 100) * r.width * factorX;
        const reachY = (eye.h / 100) * r.height * factorY;

        mx.set(dir.x * reachX * travel);
        my.set(dir.y * reachY * travel * (dir.y < 0 ? upTravel : 1));
      };

      move(eyes[0], left, rawLX, rawLY, 0.25, 0.25);
      move(eyes[1], right, rawRX, rawRY, 0.35, 0.25);
    };

    const rest = () => {
      if (box.current) {
        look(REST_L, REST_R, box.current.getBoundingClientRect());
      }
    };

    const onMove = (e) => {
      if (e.pointerType !== "mouse" || !box.current) return;
      const r = box.current.getBoundingClientRect();

      const cx = r.left + r.width * eyeCenter;
      const cy = r.top + r.height * eyeLine;
      let dx = clamp(((e.clientX - cx) / window.innerWidth) * sensitivity);
      let dy = clamp(((e.clientY - cy) / window.innerHeight) * sensitivity);

      const len = Math.hypot(dx, dy);
      if (len > 1) {
        dx /= len;
        dy /= len;
      }

      look({ x: dx, y: dy }, { x: dx, y: dy }, r);
    };

    const observer = new ResizeObserver(rest);
    observer.observe(box.current);

    window.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", rest);
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", rest);
    };
  }, [eyes, travel, upTravel, sensitivity, rawLX, rawLY, rawRX, rawRY]);

  return (
    <div ref={box} className="relative h-full w-full">
      {eyes.map((eye, i) => (
        <div
          key={i}
          className={`absolute rounded-[50%] ${
            debug ? "outline-2 outline-red-500" : ""
          }`}
          style={{
            left: `${eye.left}%`,
            top: `${eye.top}%`,
            width: `${eye.w}%`,
            height: `${eye.h}%`,
            transform: "translate(-50%, -50%)",
            backgroundColor: whiteColor,
          }}
        >
          <motion.div
            className="absolute right-1/5 top-1/2 aspect-square rounded-full"
            style={{
              width: `${(eye.pupil / eye.w) * 100}%`,
              marginLeft: `${-(eye.pupil / eye.w) * 50}%`,
              marginTop: `${-(eye.pupil / eye.w) * 50}%`,
              backgroundColor: pupilColor,
              x: pupils[i].x,
              y: pupils[i].y,
            }}
          />
          <motion.div
            className="absolute right-1/5 top-1/2 aspect-square rounded-full"
            style={{
              width: `${(eye.pupil / eye.w) * 40}%`,
              marginRight: `${i % 2 == 0 ? -(eye.pupil / eye.w) * 7 : -(eye.pupil / eye.w) * 6}%`,
              marginTop: `${-(eye.pupil / eye.w) * 40}%`,
              backgroundColor: whiteColor,
              x: pupils[i].x,
              y: pupils[i].y,
            }}
          />
        </div>
      ))}

      <img
        src={src}
        alt=""
        className={`pointer-events-none absolute inset-0 h-full w-full object-contain ${
          debug ? "opacity-60" : ""
        }`}
        draggable={false}
      />
    </div>
  );
}

export default memo(MovingEyes);
