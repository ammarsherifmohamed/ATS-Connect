import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  Badge,
  Brand,
  Empty,
  Icon,
  OpportunityCard,
  SectionTitle,
  arrow,
  dayOffset,
  getRelevant,
  levels,
  link,
  opportunities,
  panel,
  primary,
  reasonFor,
  secondary,
  shell,
  tagline,
  textButton,
  useDate,
  useText,
} from "./App";
import type { Copy, IconName, Profile } from "./App";
import {
  initialJourney,
  roadmapProgress,
  skillSeed,
  trackSeed,
} from "./Journey";
import type { Journey, Skill, Track } from "./Journey";

const rise = "motion-safe:animate-[ats-rise_.6s_ease-out_both]";
const shadow = "shadow-lg shadow-navy/10";
const tile =
  "grid size-11 shrink-0 place-items-center rounded-xl bg-foam text-sea";
const heroDelay = [
  "[animation-delay:0ms]",
  "[animation-delay:90ms]",
  "[animation-delay:180ms]",
  "[animation-delay:270ms]",
];

function useSeen() {
  const ref = useRef<HTMLDivElement>(null),
    [seen, setSeen] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return { ref, seen };
}
function Reveal({ children }: { children: ReactNode }) {
  const { ref, seen } = useSeen();
  return (
    <div ref={ref} className={seen ? rise : ""}>
      {children}
    </div>
  );
}
function Waves({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 480"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
      fill="none"
    >
      <path
        d="M0 320c185-125 365 89 591 17 210-67 256-258 521-226 130 15 232 69 328 32v337H0Z"
        className="fill-foam/70"
      />
      <path
        d="M0 378c185-120 373 72 612 3 190-56 267-185 490-163 144 14 244 64 338 21v241H0Z"
        className="fill-white/45"
      />
      <path
        d="M0 348c206-135 374 86 610 10 190-60 274-228 516-199 128 15 225 61 314 30M0 412c205-130 391 72 629 4 182-53 254-174 484-147 130 16 234 55 327 19"
        className="stroke-current/20"
      />
    </svg>
  );
}
function MiniCard({
  kind,
}: {
  kind: "roadmap" | "passport" | "opportunities";
}) {
  const t = useText(),
    date = useDate();
  const isRoad = kind === "roadmap",
    isPassport = kind === "passport";
  const icon = isRoad ? "route" : isPassport ? "passport" : "brief";
  const label = t(
    isRoad
      ? ["خريطة التعلّم", "Learning roadmap"]
      : isPassport
        ? ["جواز المهارات", "Skills Passport"]
        : ["فرصة تعليمية", "Learning opportunity"],
  );
  return (
    <div
      className={`${panel} ${shadow} overflow-hidden ${isRoad ? "border-sea/35" : ""}`}
    >
      <div
        className={`flex items-center gap-2 border-b border-line px-3 py-2 sm:px-4 ${isRoad ? "bg-navy text-white" : "bg-white text-sea"}`}
      >
        <Icon name={icon} size={17} />
        <span className="text-sm font-semibold">{label}</span>
      </div>
      <div className="p-3 sm:p-4">
        {isRoad ? (
          <>
            <Badge>{t(["خطوتك التالية", "Your next step"])}</Badge>
            <p className="mt-2 text-sm font-bold">{t(skillSeed[1].name)}</p>
            <p className="mt-1 text-sm text-muted">
              {t(trackSeed[0].stages[0].title)}
            </p>
            <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-sea" />
              <span className="h-0.5 flex-1 bg-current" />
              <span className="size-2 rounded-full bg-progress ring-2 ring-foam" />
              <span className="h-0.5 flex-1 bg-line" />
              <span className="size-2 rounded-full bg-line" />
            </div>
          </>
        ) : isPassport ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-1">
              <bdi className="text-sm font-bold">HTML &amp; CSS</bdi>
              <Badge>{t(levels[1])}</Badge>
            </div>
            <LevelBar level={1} />
            <p className="mt-2 text-sm text-muted">
              {t(["مُصرّح بها ذاتيًا", "Self-declared"])}
            </p>
          </>
        ) : (
          <>
            <p className="text-sm font-bold">{t(opportunities[0].title)}</p>
            <p dir="ltr" className="mt-1 w-fit text-sm text-muted">
              freeCodeCamp
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-sm text-sea">
              <Icon name="calendar" size={15} />
              {date(dayOffset(opportunities[0].days))}
            </p>
          </>
        )}
      </div>
    </div>
  );
}
function HeroStack() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      !window.matchMedia(
        "(prefers-reduced-motion: no-preference) and (pointer: fine)",
      ).matches
    )
      return;
    const move = (e: PointerEvent) => {
      const r = node.getBoundingClientRect();
      node.style.setProperty(
        "--px",
        `${((e.clientX - r.left) / r.width - 0.5) * 12}px`,
      );
      node.style.setProperty(
        "--py",
        `${((e.clientY - r.top) / r.height - 0.5) * 12}px`,
      );
    };
    const reset = () => {
      node.style.removeProperty("--px");
      node.style.removeProperty("--py");
    };
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerleave", reset);
    return () => {
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerleave", reset);
    };
  }, []);
  return (
    <div
      ref={ref}
      className="relative isolate mx-auto min-h-96 w-full max-w-xl sm:min-h-104"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-[10%] inset-y-[9%] -z-10 rounded-full border border-current/25 bg-[repeating-radial-gradient(ellipse_at_center,transparent_0,transparent_29px,var(--color-line)_30px,transparent_31px)]"
      />
      <div
        className={`absolute start-[9%] top-[3%] z-20 w-[64%] sm:start-[15%] sm:w-[58%] ${rise} [animation-delay:220ms]`}
      >
        <div className="motion-safe:translate-x-[var(--px,0px)] motion-safe:translate-y-[var(--py,0px)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out">
          <MiniCard kind="roadmap" />
        </div>
      </div>
      <div
        className={`absolute end-0 top-[43%] z-10 w-[63%] sm:end-[3%] sm:w-[55%] ${rise} [animation-delay:310ms]`}
      >
        <div className="motion-safe:translate-x-[calc(var(--px,0px)*-.55)] motion-safe:translate-y-[calc(var(--py,0px)*-.55)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out">
          <MiniCard kind="passport" />
        </div>
      </div>
      <div
        className={`absolute bottom-[3%] start-0 z-20 w-[58%] sm:start-[4%] sm:w-[51%] ${rise} [animation-delay:400ms]`}
      >
        <div className="motion-safe:translate-x-[calc(var(--px,0px)*.55)] motion-safe:translate-y-[calc(var(--py,0px)*.55)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out">
          <MiniCard kind="opportunities" />
        </div>
      </div>
      <Icon
        name="spark"
        size={28}
        className="absolute end-[10%] top-[13%] text-current"
      />
      <Icon
        name="spark"
        size={20}
        className="absolute bottom-[8%] end-[12%] text-current"
      />
    </div>
  );
}
const how: { title: Copy; icon: IconName }[] = [
  { title: ["أنشئ حسابك", "Create an account"], icon: "user" },
  { title: ["أعِدّ رحلتك", "Set up your journey"], icon: "spark" },
  { title: ["اتبع خريطة التعلّم", "Follow your roadmap"], icon: "route" },
  { title: ["اكتشف الفرص", "Discover opportunities"], icon: "compass" },
];
const features = [
  {
    kind: "opportunities",
    title: ["الفرص", "Opportunities"],
    desc: [
      "تصفّح الدورات والمنح والتدريبات المناسبة لك.",
      "Find courses, scholarships and training that suit you.",
    ],
  },
  {
    kind: "passport",
    title: ["جواز المهارات", "Skills Passport"],
    desc: [
      "اجمع مهاراتك ومشروعاتك وشهاداتك.",
      "Keep your skills, projects and certificates together.",
    ],
  },
  {
    kind: "roadmap",
    title: ["خريطة التعلّم", "Learning roadmap"],
    desc: [
      "اعرف خطوتك التالية وتابع تقدّمك في مسارك.",
      "See your next step and track your progress.",
    ],
  },
] as const;

export function NewLanding() {
  const t = useText();
  return (
    <main id="main">
      <section className="relative isolate overflow-hidden border-b border-line bg-linear-to-br from-white via-paper to-foam">
        <Waves className="-z-10" />
        <div
          className={`${shell} grid items-center gap-6 pb-4 pt-12 md:min-h-128 md:grid-cols-2 md:gap-12 md:py-12`}
        >
          <div>
            <p
              className={`${rise} ${heroDelay[0]} mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold text-sea`}
            >
              <Icon name="spark" size={15} />
              {t(tagline)}
            </p>
            <h1
              className={`${rise} ${heroDelay[1]} text-[clamp(2.125rem,4.35vw,4rem)] font-bold leading-[1.21] tracking-[-.035em] rtl:tracking-normal`}
            >
              {t([
                "منصة طلاب التكنولوجيا",
                "The platform for Applied Technology",
              ])}
              <br className="hidden lg:block" />{" "}
              <span className="text-sea">
                {t(["التطبيقية في مصر", "students in Egypt"])}
              </span>
            </h1>
            <p
              className={`${rise} ${heroDelay[2]} mt-5 max-w-md text-base leading-8 text-muted md:text-xl`}
            >
              {t([
                "اكتشف الفرص، تابع مهاراتك، واجمع إنجازاتك في مكان واحد.",
                "Discover opportunities, track your skills, and keep your achievements in one place.",
              ])}
            </p>
            <div
              className={`${rise} ${heroDelay[3]} mt-6 flex flex-wrap gap-3 md:mt-8`}
            >
              <a className={primary} href={link("register")}>
                {t(["ابدأ دلوقتي", "Get started"])}
                {arrow}
              </a>
              <a className={secondary} href={link("opportunities")}>
                {t(["تصفح الفرص", "Browse opportunities"])}
              </a>
            </div>
          </div>
          <HeroStack />
        </div>
      </section>
      <section id="how-it-works" className={`${shell} py-12 md:py-16`}>
        <Reveal>
          <h2 className="mb-6 text-3xl font-bold">
            {t(["كيف تعمل المنصة؟", "How it works"])}
          </h2>
          <ol className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {how.map((step, i) => (
              <li key={step.icon} className={`${panel} p-4 md:p-5`}>
                <div className="flex items-center justify-between gap-2">
                  <span className={tile}>
                    <Icon name={step.icon} />
                  </span>
                  <span className="text-sm font-semibold text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-4 font-semibold">{t(step.title)}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>
      <section className="border-y border-line bg-paper">
        <div className={`${shell} py-12 md:py-16`}>
          <Reveal>
            <h2 className="mb-6 text-3xl font-bold">
              {t(["أدوات رحلتك", "Tools for your journey"])}
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {features.map((f) => (
                <article
                  key={f.kind}
                  className={`${panel} flex min-w-0 flex-col p-4 md:p-5`}
                >
                  <h3 className="text-xl font-bold">{t([...f.title])}</h3>
                  <p className="mb-5 mt-2 text-sm leading-6 text-muted">
                    {t([...f.desc])}
                  </p>
                  <div className="mt-auto rounded-xl bg-paper p-3">
                    <MiniCard kind={f.kind} />
                  </div>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
      <section className={`${shell} py-12 md:py-16`}>
        <Reveal>
          <div className="grid gap-6 rounded-2xl border border-line bg-paper p-5 md:grid-cols-[.8fr_1.2fr] md:items-center md:p-8">
            <div>
              <Badge>{t(["معاينة", "Preview"])}</Badge>
              <h2 className="mt-3 text-3xl font-bold">
                {t(["لوحة الطالب", "Student dashboard"])}
              </h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                {t([
                  "شاهد مسارك ومهاراتك وخطوتك التالية في مكان واحد.",
                  "See your track, skills and next step in one place.",
                ])}
              </p>
              <a
                href={link("dashboard/preview")}
                className={`${textButton} mt-3`}
              >
                {t(["شاهد لوحة الطالب", "Preview the dashboard"])}
                {arrow}
              </a>
            </div>
            <div className={`${panel} ${shadow} p-4`}>
              <p className="mb-4 flex items-center gap-2 text-sm font-bold">
                <Icon name="home" size={18} className="text-sea" />
                {t(["مسار تطوير الويب", "Web development track"])}
              </p>
              <StageStrip
                stages={previewTrack.stages}
                current={previewTrack.stages[0].id}
                completed={[]}
              />
            </div>
          </div>
        </Reveal>
      </section>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <div className={`${shell} py-10 md:py-12`}>
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-5">
              <h2 className="text-3xl font-bold">
                {t(["ابدأ رحلتك", "Start your journey"])}
              </h2>
              <a
                className={`${secondary} border-white`}
                href={link("register")}
              >
                {t(["أنشئ حسابك", "Create an account"])}
                {arrow}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <footer className="border-t border-line bg-paper">
        <div
          className={`${shell} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4`}
        >
          <Brand />
          <p className="text-sm text-muted">{t(tagline)}</p>
        </div>
      </footer>
    </main>
  );
}

const previewTrack = trackSeed[0];
const previewJourney: Journey = {
  ...initialJourney,
  finished: true,
  track: previewTrack.id,
  skills: { html: "1", js: "0", git: "0" },
  progress: { "web/web-basics/html": "done", "web/web-basics/js": "working" },
};
function StageStrip({
  stages,
  current,
  completed,
}: {
  stages: Track["stages"];
  current?: string;
  completed: string[];
}) {
  const t = useText(),
    { ref, seen } = useSeen();
  return (
    <div
      ref={ref}
      tabIndex={stages.length > 2 ? 0 : undefined}
      aria-label={t(["مراحل المسار", "Track stages"])}
      className="overflow-x-auto pb-2"
    >
      <ol className="relative flex min-w-full">
        <li
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-4 h-0.5 bg-line"
        >
          <span
            className={`block h-full bg-current/45 ltr:origin-left rtl:origin-right ${seen ? "motion-safe:animate-[ats-line_.7s_ease-out_both]" : ""}`}
          />
        </li>
        {stages.map((s, i) => {
          const active = current === s.id,
            done = completed.includes(s.id);
          return (
            <li
              key={s.id}
              aria-current={active ? "step" : undefined}
              className="relative z-1 flex min-w-32 flex-1 flex-col items-center px-2 text-center"
            >
              <span
                className={`mb-2 grid size-8 place-items-center rounded-full border text-sm font-semibold ${active ? "border-sea bg-sea text-white" : done ? "border-current bg-foam text-navy" : "border-line bg-white text-muted"}`}
              >
                {done ? <Icon name="check" size={16} /> : i + 1}
              </span>
              <span className="text-sm font-semibold">{t(s.title)}</span>
              <span
                className={`mt-1 text-sm ${active ? "font-semibold text-sea" : "text-muted"}`}
              >
                {t(
                  active
                    ? ["المرحلة الحالية", "Current stage"]
                    : done
                      ? ["مكتملة", "Completed"]
                      : ["قادمة", "Upcoming"],
                )}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
function Ring({ value }: { value: number }) {
  const t = useText(),
    { ref, seen } = useSeen();
  return (
    <div
      ref={ref}
      role="progressbar"
      aria-label={t(["اكتمال خريطة التعلّم", "Roadmap completion"])}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={value}
      className="relative mx-auto grid size-28 place-items-center"
    >
      <svg
        viewBox="0 0 112 112"
        className="absolute inset-0 size-full -rotate-90"
        aria-hidden="true"
        fill="none"
        strokeWidth="9"
      >
        <circle cx="56" cy="56" r="47" className="stroke-line" />
        <circle
          cx="56"
          cy="56"
          r="47"
          pathLength="100"
          strokeDasharray={`${value} 100`}
          strokeLinecap={value ? "round" : "butt"}
          className={`stroke-progress ${seen ? "motion-safe:animate-[ats-ring_.7s_ease-out_both]" : ""}`}
        />
      </svg>
      <span dir="ltr" className="text-2xl font-bold">
        {value}%
      </span>
    </div>
  );
}
function LevelBar({ level }: { level: number }) {
  const { ref, seen } = useSeen();
  return (
    <div ref={ref} className="mt-2 grid grid-cols-3 gap-1" aria-hidden="true">
      {levels.map((_, i) => (
        <span key={i} className="h-2 overflow-hidden rounded-full bg-line">
          {i <= level && (
            <span
              className={`block h-full rounded-full bg-progress rtl:origin-right ltr:origin-left ${seen ? "motion-safe:animate-[ats-line_.6s_ease-out_both]" : ""}`}
            />
          )}
        </span>
      ))}
    </div>
  );
}

type Achievement = { id: string; title: string; date?: string };
export function NewDashboard({
  profile,
  data,
  track,
  skills,
  achievements,
  preview,
}: {
  profile: Profile;
  data: Journey;
  track?: Track;
  skills: Skill[];
  achievements: Achievement[];
  preview: boolean;
}) {
  const t = useText(),
    date = useDate();
  const activeTrack = preview ? previewTrack : track;
  const answers = preview ? previewJourney : data;
  const catalog = preview ? skillSeed : skills;
  const status = activeTrack
    ? roadmapProgress(activeTrack, answers, catalog)
    : undefined;
  const shownSkills = answers.finished
    ? catalog.filter((s) => s.id in answers.skills)
    : [];
  const recProfile = preview ? { ...profile, spec: "0", year: "1" } : profile;
  const recent = preview
    ? [
        {
          id: "preview",
          title: t(["أول صفحة ويب", "First web page"]),
          date: undefined,
        },
      ]
    : achievements;
  const start = data.finished ? "track-result" : "onboarding";
  return (
    <div className="grid gap-6">
      {preview && (
        <div className="flex flex-wrap items-center justify-between gap-x-4">
          <Badge>
            {t(["معاينة ببيانات نموذجية", "Preview with sample data"])}
          </Badge>
          <a className={textButton} href={link("dashboard")}>
            {t(["اذهب إلى لوحة الطالب", "Go to your dashboard"])}
            {arrow}
          </a>
        </div>
      )}
      <section className="relative isolate grid gap-5 overflow-hidden rounded-2xl border border-line bg-linear-to-br from-white via-paper to-foam p-5 md:p-7 lg:grid-cols-[1fr_auto] lg:items-center">
        <Waves className="-z-10 opacity-65" />
        <div className="min-w-0">
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-sea">
            <Icon name="home" size={17} />
            {t(["لوحة الطالب", "Student dashboard"])}
          </p>
          <h1 className="break-words text-3xl font-bold md:text-4xl">
            {preview
              ? t(["أهلًا، نور", "Welcome, Nour"])
              : profile.name
                ? `${t(["أهلًا،", "Welcome,"])} ${profile.name}`
                : t(["أهلًا بك", "Welcome"])}
          </h1>
          <p className="mt-2 text-sm font-semibold text-sea">
            {activeTrack
              ? `${t(["مسارك", "Your track"])} · ${t(activeTrack.title)}`
              : t(["لم تختر مسارًا بعد.", "You haven’t chosen a track yet."])}
          </p>
        </div>
        {status?.next?.skill && (
          <div className={`${panel} p-4 lg:min-w-64`}>
            <p className="flex items-center gap-2 text-sm font-semibold text-sea">
              <Icon name="compass" size={17} />
              {t(["خطوتك التالية", "Your next step"])}
            </p>
            <h2 className="mt-1 text-lg font-bold">
              {t(status.next.skill.name)}
            </h2>
            {!preview && (
              <a className={textButton} href={link("roadmap")}>
                {t(["افتح الخريطة", "Open roadmap"])}
                {arrow}
              </a>
            )}
          </div>
        )}
        {!status && (
          <a className={primary} href={link(start)}>
            {t(
              data.finished
                ? ["اختر مسارك", "Choose your track"]
                : ["إعداد رحلتك", "Set up your journey"],
            )}
            {arrow}
          </a>
        )}
      </section>
      {activeTrack && status ? (
        <section
          className={`${panel} grid gap-5 p-5 lg:grid-cols-[1fr_auto] lg:items-center`}
        >
          <div className="min-w-0">
            <SectionTitle
              title={t(["خريطة التعلّم", "Learning roadmap"])}
              action={
                !preview && (
                  <a className={textButton} href={link("roadmap")}>
                    {t(["الخريطة الكاملة", "Full roadmap"])}
                    {arrow}
                  </a>
                )
              }
            />
            <StageStrip
              stages={activeTrack.stages}
              current={status.next?.stage.id}
              completed={status.completedStages}
            />
          </div>
          <div className="border-t border-line pt-4 text-center lg:border-s lg:border-t-0 lg:ps-6 lg:pt-0">
            <Ring
              value={
                status.total
                  ? Math.round((status.totalComplete / status.total) * 100)
                  : 0
              }
            />
            <p className="mt-2 text-sm font-semibold text-muted">
              {t(["اكتمال المسار", "Track completion"])}
            </p>
          </div>
        </section>
      ) : (
        <Empty
          text={t([
            "ستظهر خريطة التعلّم وخطوتك التالية بعد اختيار المسار.",
            "Your roadmap and next step will appear after you choose a track.",
          ])}
        />
      )}
      <section className={`${panel} p-5`}>
        <SectionTitle
          title={t(["مستويات المهارات", "Skill levels"])}
          action={
            !preview && (
              <a className={textButton} href={link("passport")}>
                {t(["جواز المهارات", "Skills Passport"])}
                {arrow}
              </a>
            )
          }
        />
        {shownSkills.length ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {shownSkills.map((skill) => {
              const level = Number(answers.skills[skill.id]);
              return (
                <div key={skill.id} className="rounded-xl bg-paper p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                    <span className="font-semibold">{t(skill.name)}</span>
                    <span className="text-muted">{t(levels[level])}</span>
                  </div>
                  <LevelBar level={level} />
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-sm text-muted">
            {t([
              "ستظهر المهارات التي تضيفها في إعداد الرحلة هنا.",
              "Skills you add during setup will appear here.",
            ])}
          </p>
        )}
      </section>
      <section>
        <SectionTitle
          title={t(["فرص مقترحة لك", "Recommended opportunities"])}
          action={
            <a className={textButton} href={link("opportunities")}>
              {t(["تصفح الفرص", "Browse opportunities"])}
              {arrow}
            </a>
          }
        />
        {answers.finished ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {getRelevant(recProfile)
              .slice(0, 3)
              .map((o) => (
                <OpportunityCard
                  key={o.id}
                  item={o}
                  reason={t(reasonFor(o, recProfile))}
                />
              ))}
          </div>
        ) : (
          <Empty
            text={t([
              "أكمل إعداد رحلتك لعرض فرص تناسب تخصصك.",
              "Finish setup to see opportunities for your specialization.",
            ])}
          />
        )}
      </section>
      <section className={`${panel} p-5`}>
        <SectionTitle title={t(["الإنجازات الأخيرة", "Recent achievements"])} />
        {recent.length ? (
          <ol className="ms-3 grid gap-3 border-s border-line ps-5">
            {recent.map((a) => (
              <li key={a.id} className="relative py-1">
                <span className="absolute -start-8 top-1 grid size-6 place-items-center rounded-full bg-foam text-sea">
                  <Icon name="medal" size={14} />
                </span>
                <p
                  dir="auto"
                  className="w-fit max-w-full break-words text-sm font-semibold"
                >
                  {a.title}
                </p>
                {a.date && (
                  <time dateTime={a.date} className="text-sm text-muted">
                    {date(a.date)}
                  </time>
                )}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-sm text-muted">
            {t(["لا توجد إنجازات بعد.", "No achievements yet."])}
          </p>
        )}
      </section>
    </div>
  );
}
