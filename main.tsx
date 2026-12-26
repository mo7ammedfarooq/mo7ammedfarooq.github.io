/// <reference types="vite/client" />
import { createRoot } from "react-dom/client";
import { useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  CodeXml,
  Menu,
  X,
  ScanLine,
  Activity,
  Mail,
} from "lucide-react";
import "@fontsource-variable/manrope";
import "./style.css";
const github = "https://github.com/mo7ammedfarooq";
const socials = [
  ["GitHub", github],
  ["LeetCode", "https://leetcode.com/u/mo7ammedfarooq/"],
  ["GeeksforGeeks", "https://www.geeksforgeeks.org/user/farooqmohammed346/"],
];
function Links() {
  return (
    <div className="flex gap-4 flex-wrap">
      {socials.map(([label, url]) => (
        <a key={label} href={url}>
          {label}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
}
function Badge() {
  const reduce = useReducedMotion(),
    { scrollY } = useScroll(),
    y = useTransform(scrollY, [0, 700], [0, 55]);
  return (
    <motion.div className="hanger" style={{ y: reduce ? 0 : y }}>
      <div className="strap">
        <CodeXml />
        <CodeXml />
      </div>
      <motion.div
        className="badge"
        initial={{ rotate: 6 }}
        whileHover={reduce ? undefined : { rotate: 1 }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType === "touch") return;
          let b = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.rotate =
            "y " + ((e.clientX - b.left) / b.width - 0.5) * 18 + "deg";
        }}
        onPointerLeave={(e) => (e.currentTarget.style.rotate = "")}
      >
        <div className="slot" />
        <img src="./ridge.webp" alt="" width="960" height="620" />
        <div className="p-2 pt-4">
          <div className="flex justify-between items-center">
            <strong>Mohammed Farooq</strong>
            <CodeXml color="#ed5820" />
          </div>
          Software Engineer
          <div className="mt-5 pt-4 border-t border-dashed border-stone-300 flex justify-between items-center">
            <div className="barcode" />
            <a href={github}>
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
function Contact() {
  const [status, set] = useState("");
  const endpoint =
    import.meta.env.VITE_CONTACT_URL ||
    (import.meta.env.VITE_PAGES ? "" : "/api/contact");
  return (
    <div>
      <Links />
      {endpoint ? (
        <form
          className="grid gap-4 mt-7"
          onSubmit={async (e) => {
            e.preventDefault();
            let f = e.currentTarget,
              data = Object.fromEntries(new FormData(f));
            if (Object.values(data).some((v) => !String(v).trim()))
              return set("Please complete all fields.");
            set("Sending…");
            try {
              let res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
                signal: AbortSignal.timeout(12000),
              });
              if (res.status !== 201) throw Error();
              f.reset();
              set("Thanks! Your message was saved.");
            } catch {
              set("Message could not be saved. Please try again.");
            }
          }}
        >
          <label>
            Name
            <input required name="name" autoComplete="name" maxLength={100} />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              pattern="[^@ ]+@[^@ ]+[.][^@ ]+"
              name="email"
              autoComplete="email"
              maxLength={254}
            />
          </label>
          <label>
            Message
            <textarea required name="message" rows={4} maxLength={3000} />
          </label>
          <button className="pill dark" disabled={status === "Sending…"}>
            Send message <Mail size={17} />
          </button>
          <span role="status">{status}</span>
        </form>
      ) : (
        <p className="mt-6">You can find me on the profiles above.</p>
      )}
    </div>
  );
}
const projects = [
  [
    "Cattle Health Assessment",
    "I combined cattle photos and reported symptoms to generate structured assessments and recommendations using multimodal language models.",
    "React · Node.js · Supabase · PostgreSQL",
    "https://cattlecareai.vercel.app/",
  ],
  [
    "Sorting Visualizer",
    "I animated five sorting algorithms, using asynchronous JavaScript to pause between operations so each step is easy to follow.",
    "JavaScript · HTML · CSS",
    "https://farooq-sorting-visualiser.netlify.app/",
  ],
];
function App() {
  const [open, toggle] = useState(false),
    reduce = useReducedMotion();
  const reveal = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 24 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.55 },
      };
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between h-21">
          <a className="logo" aria-label="Mohammed Farooq home" href="#home">
            MF<span>.</span>
          </a>
          <nav className={open ? "open" : ""}>
            {["About", "Projects", "Experience", "Skills"].map((s) => (
              <a
                key={s}
                href={"#" + s.toLowerCase()}
                onClick={() => toggle(false)}
              >
                {s}
              </a>
            ))}
          </nav>
          <a
            className="pill dark ml-auto md:ml-0"
            href="#contact"
            onClick={() => toggle(false)}
          >
            Let's talk <ArrowUpRight size={17} />
          </a>
          <button
            className="md:hidden ml-4"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="home">
        <div className="hero">
          <div className="wrap stage">
            <div className="copy">
              <div className="eyebrow">
                <i /> Software Engineer
              </div>
              <h1>
                {["Mohammed", "Farooq"].map((s, i) => (
                  <motion.div
                    key={s}
                    initial={reduce ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.13, duration: 0.55 }}
                  >
                    {s}
                    {i === 1 && <span>.</span>}
                  </motion.div>
                ))}
              </h1>
              <p>
                I build web applications with React and Node.js, from
                interactive interfaces to faster APIs.
              </p>
              <div className="flex gap-3 mt-8 flex-wrap">
                <a className="pill dark" href="#projects">
                  View projects <ArrowDown size={17} />
                </a>
                <a className="pill" href="#contact">
                  Contact <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <Badge />
          </div>
        </div>
        <div className="wrap">
          <motion.section id="about" {...reveal}>
            <h2>
              About me<span>.</span>
            </h2>
            <div>
              <p>
                I studied Computer Science Engineering at Lovely Professional
                University and graduated in 2024. At Whatfix, I built
                proof-of-concept applications to test whether product features
                could meet customer needs.
              </p>
              <p className="mt-5">
                I’ve also solved over 250 problems on LeetCode and ranked 80th
                among 3,500 participants in a university programming exam.
              </p>
            </div>
          </motion.section>
          <section id="projects" className="block!">
            <h2>
              Selected projects<span>.</span>
            </h2>
            <div className="grid md:grid-cols-2 gap-10 mt-10">
              {projects.map(([name, desc, stack, url], i) => (
                <motion.article key={name} {...reveal}>
                  <a
                    className={"art art" + i}
                    aria-label={"Open " + name}
                    href={url}
                  >
                    {i ? (
                      <div className="flex gap-1 items-end h-3/5">
                        {[
                          5, 9, 3, 6, 8, 4, 2, 5, 7, 3, 6, 8, 10, 12, 14, 16,
                          18,
                        ].map((n, j) => (
                          <b
                            key={j}
                            style={{
                              height: n * 5 + "%",
                              background: j > 10 ? "coral" : "white",
                            }}
                          />
                        ))}
                      </div>
                    ) : (
                      <>
                        <ScanLine size={145} strokeWidth={0.7} />
                        <Activity className="absolute" size={76} />
                      </>
                    )}
                  </a>
                  <h3>{name}</h3>
                  <p>{desc}</p>
                  <div className="my-5 text-sm">{stack}</div>
                  <div className="flex gap-6">
                    <a href={url}>
                      Live demo <ArrowUpRight size={16} />
                    </a>
                    {!!i && (
                      <a href={github + "/Sorting-Visualiser"}>
                        GitHub <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>
          <motion.section id="experience" {...reveal}>
            <h2>
              Experience<span>.</span>
            </h2>
            <div>
              <small>Apr 2023 – May 2025</small>
              <h3>Software Engineer · Whatfix</h3>
              <p>
                I reduced API response latency by 15–25% through REST
                integration and backend improvements. JavaScript utilities cut
                manual work by 20%.
              </p>
              <br />
              <small>Apr – May 2022</small>
              <h3>Doubt Solver Intern · CodeChef</h3>
              <p>
                I resolved over 170 inquiries in one month, helping competitive
                programmers debug code and work through algorithms.
              </p>
            </div>
          </motion.section>
          <motion.section id="skills" {...reveal}>
            <h2>
              Skills & tools<span>.</span>
            </h2>
            <div>
              {[
                "React, TypeScript, JavaScript, Bootstrap",
                "Node.js, Express, Django, REST APIs",
                "MySQL, Firebase, Redis, PostgreSQL, MongoDB",
                "Git, GitHub, Postman, VS Code, Jira, Confluence",
              ].map((s, i) => (
                <div className="mb-5" key={s}>
                  <b>{["Frontend", "Backend", "Databases", "Tools"][i]}</b>
                  <p>{s}</p>
                </div>
              ))}
            </div>
          </motion.section>
          <section id="contact">
            <h2>
              Let's talk<span>.</span>
            </h2>
            <Contact />
          </section>
          <footer className="flex justify-between py-8 border-t border-stone-300 text-sm">
            © Mohammed Farooq
            <a href="#home">
              Back to top <ArrowUp size={15} />
            </a>
          </footer>
        </div>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
