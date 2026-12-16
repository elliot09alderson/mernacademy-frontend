import { useRef, useState } from "react";
import type { ComponentType } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { getLenis } from "@/components/SmoothScroll";
import {
  ArrowRight, Clock, Users, Loader2,
  Bot, Mic, Workflow, Sparkles, GitBranch, Search, Link2, Share2, Eye, Hammer, Database,
  Layers, Hash, MoveHorizontal, Network, GitCommit, Zap, Globe, Wand2, Gauge, Cloud,
  FileText, UserCircle, Briefcase, Handshake, MessagesSquare, ClipboardCheck, Rocket,
  Boxes, Webhook, Linkedin,
} from "lucide-react";
import {
  SiReact, SiNodedotjs, SiMongodb, SiTypescript, SiAndroid, SiApple, SiDocker, SiOllama,
} from "react-icons/si";
import { useGetActiveCoursesQuery, type Course } from "@/store/api/courseApi";

type IconType = ComponentType<{ className?: string }>;

const ease = [0.16, 1, 0.3, 1] as const;

const t = (name: string, Icon: IconType) => ({ name, Icon });

const curriculum = [
  {
    id: "ai",
    category: "AI & Agents",
    count: 12,
    topics: [
      t("Agentic AI", Bot), t("Voice Agents", Mic), t("Agentic Solutions", Workflow), t("Gen AI", Sparkles),
      t("LLM Pipeline", GitBranch), t("RAG", Search), t("LangChain", Link2), t("LangGraph", Share2),
      t("LangFuse", Eye), t("LangSmith", Hammer), t("Vector DB", Database), t("OLLAMA", SiOllama),
    ],
  },
  {
    id: "fullstack",
    category: "Full Stack Dev",
    count: 6,
    topics: [
      t("MERN Stack", Layers), t("React & Next.js", SiReact), t("Node.js & Express", SiNodedotjs),
      t("MongoDB & SQL", SiMongodb), t("TypeScript", SiTypescript), t("REST APIs", Webhook),
    ],
  },
  {
    id: "dsa",
    category: "Data Structures & Algorithms",
    count: 6,
    topics: [
      t("Arrays & Hashing", Hash), t("Two Pointers & Sliding Window", MoveHorizontal), t("Stacks & Queues", Layers),
      t("Binary Search & Trees", Network), t("Heaps & Graphs", Share2), t("Tries, DP & Backtracking", GitCommit),
    ],
    practiceUrl: "https://dsa-tracker-sable-nu.vercel.app/",
  },
  {
    id: "mobile",
    category: "Mobile & Automation",
    count: 6,
    topics: [
      t("Android App Dev (AI)", SiAndroid), t("iOS App Dev (AI)", SiApple), t("Workflow Automation", Workflow),
      t("n8n · Make · Zapier", Zap), t("Web Scraping", Globe), t("AI-Powered Tools", Wand2),
    ],
  },
  {
    id: "system",
    category: "System Design",
    count: 6,
    topics: [
      t("Distributed System Design", Network), t("Microservices", Boxes), t("Load Balancing & Caching", Gauge),
      t("System Design Interviews", MessagesSquare), t("Cloud Deployment", Cloud), t("Docker & CI/CD", SiDocker),
    ],
  },
  {
    id: "marketing",
    category: "Marketing & Growth",
    count: 6,
    topics: [
      t("Social Media Marketing", Share2), t("Content Strategy", FileText), t("Personal Branding", UserCircle),
      t("LinkedIn Growth", Linkedin), t("Freelancing", Briefcase), t("Client Acquisition", Handshake),
    ],
  },
  {
    id: "career",
    category: "Soft Skills & Career",
    count: 6,
    topics: [
      t("Communication Skills", MessagesSquare), t("Interview Preparation", ClipboardCheck), t("Resume Building", FileText),
      t("Placement Support", Briefcase), t("Industry Mentorship", UserCircle), t("Live Client Projects", Rocket),
    ],
  },
];

const WhatWeTeach = () => {
  const [active, setActive] = useState(curriculum[0].id);
  const selected = curriculum.find((c) => c.id === active)!;

  // Pin this block while scrolling through a taller wrapper, and let actual
  // scroll progress through that wrapper (not clicks alone) drive which
  // category is active — the menu advances as you scroll, then releases
  // and the page continues normally once the wrapper is exhausted.
  const wrapperRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const lastYRef = useRef(0);
  const jumpingRef = useRef(false);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (jumpingRef.current) return;

    const currentY = window.scrollY;
    const scrollingUp = currentY < lastYRef.current;
    lastYRef.current = currentY;

    // Re-entering from below (coming back up after having scrolled past
    // the whole thing): don't make the user replay every category in
    // reverse — drop them right above the section and continue.
    if (scrollingUp && progress > 0.92) {
      jumpingRef.current = true;
      const top = wrapperRef.current!.getBoundingClientRect().top + window.scrollY;
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(top, { immediate: true });
      } else {
        window.scrollTo(0, top);
      }
      setActive(curriculum[0].id);
      lastYRef.current = top;
      requestAnimationFrame(() => {
        jumpingRef.current = false;
      });
      return;
    }

    const index = Math.min(
      curriculum.length - 1,
      Math.max(0, Math.floor(progress * curriculum.length))
    );
    setActive(curriculum[index].id);
  });

  return (
    <div
      ref={wrapperRef}
      className="relative mt-24"
      style={{ height: `${curriculum.length * 100}vh` }}
    >
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, ease }}
      className="sticky top-24 border border-[#2A2522]"
    >
      {/* Header */}
      <div className="border-b border-[#2A2522] px-10 py-5 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-[0.3em] text-[#C4622D] uppercase">
          What We Teach
        </span>
        <span className="font-mono text-[9px] text-[#6B6660] tracking-[0.1em]">
          {curriculum.reduce((s, c) => s + c.count, 0)}+ topics covered
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]" style={{ minHeight: 360 }}>

        {/* Category sidebar */}
        <div className="border-b lg:border-b-0 lg:border-r border-[#2A2522]">
          {curriculum.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={`w-full text-left px-8 py-5 border-b border-[#2A2522] last:border-b-0 flex items-center justify-between group transition-colors duration-200 ${
                active === item.id
                  ? "bg-[#141210]"
                  : "hover:bg-[#141210]/50"
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`font-mono text-[9px] tracking-[0.15em] transition-colors duration-200 ${
                  active === item.id ? "text-[#C4622D]" : "text-[#3A3330]"
                }`}>
                  0{i + 1}
                </span>
                <span className={`font-display font-semibold text-sm tracking-[-0.01em] transition-colors duration-200 ${
                  active === item.id ? "text-[#F0EBE1]" : "text-[#6B6660] group-hover:text-[#A39E95]"
                }`}>
                  {item.category}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className={`font-mono text-[9px] tracking-[0.1em] transition-colors duration-200 ${
                  active === item.id ? "text-[#C4622D]" : "text-[#2A2522]"
                }`}>
                  {item.count}
                </span>
                {active === item.id && (
                  <div className="w-1 h-1 rounded-full bg-[#C4622D]" />
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Topics panel */}
        <div className="p-10 lg:p-14 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.25, ease }}
            >
              <p className="font-mono text-[9px] tracking-[0.3em] text-[#C4622D] uppercase mb-3">
                {selected.category}
              </p>
              <h3 className="font-display font-bold text-[#F0EBE1] text-2xl tracking-[-0.025em] mb-10">
                {selected.count} Topics
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {selected.topics.map(({ name, Icon }, i) => (
                  <motion.div
                    key={name}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: i * 0.04 }}
                    className="flex items-center gap-3 p-4 border border-[#2A2522] hover:border-[#C4622D]/40 hover:bg-[#141210] group transition-all duration-200 cursor-default"
                  >
                    <Icon className="h-4 w-4 text-[#C4622D] flex-shrink-0 opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
                    <span className="text-[#A39E95] group-hover:text-[#F0EBE1] text-sm font-sans leading-tight transition-colors duration-200">
                      {name}
                    </span>
                  </motion.div>
                ))}
              </div>

              {"practiceUrl" in selected && selected.practiceUrl && (
                <a
                  href={selected.practiceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.15em] uppercase text-[#C4622D] hover:text-[#D4723D] transition-colors duration-200"
                >
                  Practice on DSA Tracker
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
    </div>
  );
};

const CourseCard = ({ course, index, badgeLabel }: { course: Course; index: number; badgeLabel?: string }) => {
  const [expanded, setExpanded] = useState(false);

  const discountPercentage =
    course.originalPrice > course.discountedPrice && course.originalPrice > 0
      ? Math.round(((course.originalPrice - course.discountedPrice) / course.originalPrice) * 100)
      : 0;

  return (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, delay: index * 0.07, ease }}
    className="bg-[#0D0C0A] p-8 group hover:bg-[#141210] transition-colors duration-300 flex flex-col"
  >
    {/* Banner image or level */}
    {course.bannerImage?.url ? (
      <div className="mb-6 overflow-hidden bg-[#141210]" style={{ aspectRatio: "16/9" }}>
        <img
          src={course.bannerImage.url}
          alt={course.courseName}
          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
        />
      </div>
    ) : (
      <div className="mb-6">
        <span className="font-mono text-[9px] text-[#C4622D] tracking-[0.25em] uppercase border border-[#C4622D]/30 px-3 py-1.5">
          {badgeLabel ?? course.level}
        </span>
      </div>
    )}

    <h3 className="font-display font-semibold text-[#F0EBE1] text-xl tracking-[-0.02em] mb-3">
      {course.courseName}
    </h3>

    <p className={`text-[#6B6660] text-sm leading-relaxed mb-2 flex-grow ${expanded ? "" : "line-clamp-3"}`}>
      {course.description}
    </p>

    {course.description.length > 150 && (
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="self-start font-mono text-[10px] text-[#C4622D] hover:text-[#D4723D] tracking-[0.1em] uppercase mb-4 transition-colors duration-200"
      >
        {expanded ? "Read Less" : "Read More"}
      </button>
    )}

    <div className="flex items-center gap-5 font-mono text-[10px] text-[#6B6660] tracking-[0.1em] mb-6">
      <span className="flex items-center gap-1.5 uppercase">
        <Clock className="h-3 w-3" />
        {course.duration}
      </span>
      <span className="flex items-center gap-1.5 uppercase">
        <Users className="h-3 w-3" />
        {course.batchSize} seats
      </span>
    </div>

    {/* Pricing */}
    <div className="border-t border-[#2A2522] pt-6">
      <div className="flex items-baseline justify-between mb-5">
        {course.discountedPrice > 0 ? (
          <>
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-2xl font-bold text-[#F0EBE1] tracking-[-0.02em]">
                ₹{course.discountedPrice.toLocaleString("en-IN")}
              </span>
              {course.originalPrice > course.discountedPrice && (
                <span className="font-mono text-sm text-[#6B6660] line-through">
                  ₹{course.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            {discountPercentage > 0 && (
              <span className="font-mono text-[10px] text-[#C4622D] border border-[#C4622D]/30 px-2 py-1 tracking-[0.1em]">
                −{discountPercentage}%
              </span>
            )}
          </>
        ) : (
          <span className="font-mono text-sm font-bold text-[#C4622D] tracking-[0.02em]">
            Pay Only After You Succeed — Call +91 8770800807
          </span>
        )}
      </div>

      <button
        onClick={() =>
          document
            .getElementById("course-info")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="w-full flex items-center justify-between px-5 py-3.5 bg-[#C4622D] hover:bg-[#D4723D] text-[#F0EBE1] text-sm font-display font-semibold tracking-[0.05em] transition-colors duration-200"
      >
        Enroll Now
        <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
      </button>
    </div>
  </motion.div>
  );
};

export const CourseSection = () => {
  const { data: coursesData, isLoading } = useGetActiveCoursesQuery({ limit: 10 });

  const FLAGSHIP_BADGES: Record<string, string> = {
    "PGP-01": "For Freshers",
    "CAP-01": "For Experienced",
  };
  const regularCourses = coursesData?.data.filter((c) => !(c.courseCode in FLAGSHIP_BADGES)) ?? [];
  const flagshipCourses = coursesData?.data.filter((c) => c.courseCode in FLAGSHIP_BADGES) ?? [];

  return (
    <section id="courses" className="py-32 px-6 lg:px-8 bg-[#0D0C0A]">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease }}
          className="mb-20"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] text-[#C4622D] uppercase block mb-6">
            Curriculum
          </span>
          <h2
            className="font-display font-bold text-[#F0EBE1] leading-[1.05] tracking-[-0.03em] mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            Placement-Oriented<br />Courses
          </h2>
          <p className="text-[#6B6660] text-base max-w-xl leading-relaxed">
            Industry-designed curriculum with hands-on projects, live sessions,
            and guaranteed placement support.
          </p>
        </motion.div>

        {/* Courses */}
        {isLoading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="h-6 w-6 animate-spin text-[#C4622D]" />
          </div>
        ) : regularCourses.length ? (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px"
            style={{ backgroundColor: "#2A2522" }}
          >
            {regularCourses.map((course, index) => (
              <CourseCard key={course._id} course={course} index={index} />
            ))}
          </div>
        ) : (
          <div className="border border-[#2A2522] p-16 text-center">
            <p className="font-mono text-sm text-[#6B6660] tracking-[0.1em]">
              No courses available at the moment
            </p>
          </div>
        )}

        {/* Our Flagship Programs */}
        {!isLoading && flagshipCourses.length > 0 && (
          <div className="mt-24">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease }}
              className="mb-12"
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-[#C4622D] uppercase block mb-6">
                Beyond the Classroom
              </span>
              <h2
                className="font-display font-bold text-[#F0EBE1] leading-[1.05] tracking-[-0.03em]"
                style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}
              >
                Our Flagship Programs
              </h2>
            </motion.div>

            <div
              className="grid grid-cols-1 lg:grid-cols-2 gap-px"
              style={{ backgroundColor: "#2A2522" }}
            >
              {flagshipCourses.map((course, index) => (
                <CourseCard
                  key={course._id}
                  course={course}
                  index={index}
                  badgeLabel={FLAGSHIP_BADGES[course.courseCode]}
                />
              ))}
            </div>
          </div>
        )}

        {/* What We Teach — interactive tabs */}
        <WhatWeTeach />

        {/* Why MERN Academy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease }}
          className="mt-24 border border-[#2A2522]"
        >
          <div className="border-b border-[#2A2522] px-10 py-5">
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#C4622D] uppercase">
              Why MERN Academy
            </span>
          </div>
          <div
            className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x"
            style={{ borderColor: "#2A2522" }}
          >
            {[
              {
                num: "01",
                title: "Live 1-on-1 Sessions",
                desc: "Weekend doubt-clearing sessions with industry experts who've shipped real products.",
              },
              {
                num: "02",
                title: "Certification Program",
                desc: "Industry-recognized vocational training certificates upon program completion.",
              },
              {
                num: "03",
                title: "Real Client Projects",
                desc: "Work on actual client projects during the course to build a production portfolio.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="p-10 hover:bg-[#141210] transition-colors duration-300 border-[#2A2522]"
                style={{ borderColor: "#2A2522" }}
              >
                <div className="font-mono text-[10px] text-[#6B6660] tracking-[0.2em] mb-5">
                  {item.num}
                </div>
                <h4 className="font-display font-semibold text-[#F0EBE1] text-lg tracking-[-0.01em] mb-3">
                  {item.title}
                </h4>
                <p className="text-[#6B6660] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
