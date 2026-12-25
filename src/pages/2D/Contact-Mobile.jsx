import React, { useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import CV from "../../assets/Aseel Fatayerji - CV.pdf";
import { faPaperPlane, faEnvelope, faDownload } from "@fortawesome/free-solid-svg-icons";
import { faLinkedinIn } from "@fortawesome/free-brands-svg-icons";
import Popup from "../../components/Popup";

const SOCIALS = [
  { icon: faEnvelope, label: "fatayerjiaseel@email.com", href: "mailto:fatayerjiaseel@email.com" },
  { icon: faLinkedinIn, label: "LinkedIn", href: "https://www.linkedin.com/in/aseel-f-7a1b49235/" },
  { icon: faDownload, label: "Resume", href: CV },
];

const rise = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const fieldClass = "min-w-0 shadow-[4px_4px_0_#000] text-start bg-white border-4 border-black rounded-lg p-2";
const legendClass = "px-2 text-sm font-bold bg-blue-300 border-2 border-black rounded-md";
const inputClass = "w-full outline-none text-base bg-transparent placeholder:text-slate-600";

function ContactMobile() {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", `${import.meta.env.VITE_form_token}`);
    const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: formData });
    const data = await response.json();
    setResult(data.success ? "Success" : "Error");
    setTimeout(() => setResult(""), 2000);
  };

  return (
    <section id="Contact" className="overflow-hidden border-2 border-gray-600 bg-[#05050a] rounded-4xl">
      <motion.div
        className="flex flex-col md:flex-row"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        transition={{ staggerChildren: 0.12 }}
      >
        <motion.div variants={rise} className="w-full min-w-0 p-6 md:p-12">
          <h2 className="text-[clamp(2rem,9vw,3.75rem)] font-black leading-none">LET'S CREATE</h2>
          <h2 className="hand-written -rotate-3 text-[clamp(1.25rem,6vw,3rem)] text-[#FF6FB5] underline decoration-4 underline-offset-8 mt-3 w-fit">
            SOMETHING GREAT!
          </h2>
          <p className="fredoka mt-6 text-base md:text-2xl">
            Have a project in mind? Let's bring your ideas to life.
          </p>
          <ul className="mt-5 space-y-3 space-grotesk">
            {SOCIALS.map((item) => (
              <li key={item.label}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                  <span className="shadow-[3px_3px_0_#fff] flex size-10 shrink-0 items-center justify-center rounded-lg border-2 border-black bg-[#FF6FB5] text-black">
                    <FontAwesomeIcon icon={item.icon} />
                  </span>
                  <span className="min-w-0 break-all text-sm md:text-lg">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div variants={rise} className="w-full bg-blue-300 fredoka text-[#141414] p-5 md:w-[45%] md:p-10">
          <form className="flex w-full flex-col gap-5" onSubmit={onSubmit}>
            <span className="shadow-[3px_3px_0_#000] w-fit self-center rounded-lg border-4 border-black px-4 py-1 text-xs font-black tracking-widest md:self-start">
              CONTACT ME
            </span>
            <fieldset className={fieldClass}>
              <legend className={legendClass}>Email</legend>
              <input name="email" type="email" className={inputClass} placeholder="Enter your email" aria-label="Email" required />
            </fieldset>
            <fieldset className={fieldClass}>
              <legend className={legendClass}>Description</legend>
              <textarea name="message" rows={4} className={inputClass} placeholder="Project description" aria-label="Description" required />
            </fieldset>
            <button
              type="submit"
              className="send flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-lg border-4 border-black bg-[#141414] p-2 font-bold text-white shadow-[5px_5px_0_#fff] md:w-fit"
            >
              <div className="svg-wrapper-1">
                <div className="svg-wrapper">
                  <FontAwesomeIcon icon={faPaperPlane} className="icon" />
                </div>
              </div>
              <span>Send</span>
            </button>
          </form>
          {result !== "" && <Popup msg={result} closePreview={() => setResult("")} />}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default ContactMobile;