import { useEffect, useRef, useState } from "react";
import {
  Badge,
  Empty,
  Field,
  Heading,
  Icon,
  IndexSelect,
  Status,
  arrow,
  backArrow,
  go,
  input,
  levels,
  link,
  panel,
  primary,
  secondary,
  specialties,
  textButton,
  useText,
  years,
} from "./App";
import type { Copy } from "./App";

export type Skill = { id: string; name: Copy; tool?: boolean };
export type Resource = { id: string; name: Copy; url: string };
export type Stage = {
  id: string;
  title: Copy;
  skills: string[];
  resource: string;
};
export type Track = {
  id: string;
  title: Copy;
  reason: Copy;
  interest: string;
  spec: string;
  goal: string;
  stages: Stage[];
};
type SkillState = "next" | "working" | "done";
export type Journey = {
  step: number;
  finished: boolean;
  school: string;
  spec: string;
  year: string;
  region: string;
  interests: string[];
  work: string;
  skills: Record<string, string>;
  project: string;
  certificate: string;
  training: string;
  goal: string;
  hours: string;
  english: string;
  track: string;
  progress: Record<string, SkillState>;
};

export const initialJourney: Journey = {
  step: 0,
  finished: false,
  school: "",
  spec: "",
  year: "",
  region: "",
  interests: [],
  work: "",
  skills: {},
  project: "",
  certificate: "",
  training: "",
  goal: "",
  hours: "",
  english: "",
  track: "",
  progress: {},
};
export function useBrowserState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* The prototype still works in memory. */
    }
  }, [key, value]);
  return [value, setValue] as const;
}
export const skillSeed: Skill[] = [
  { id: "html", name: ["HTML وCSS", "HTML & CSS"] },
  { id: "js", name: ["جافاسكريبت", "JavaScript"] },
  { id: "git", name: ["جيت", "Git"], tool: true },
  { id: "network", name: ["أساسيات الشبكات", "Networking fundamentals"] },
  { id: "ip", name: ["عنونة الشبكات", "IP addressing"] },
  { id: "packet", name: ["باكِت تريسر", "Packet Tracer"], tool: true },
  { id: "circuits", name: ["الدوائر الكهربائية", "Electrical circuits"] },
  { id: "automation", name: ["التحكم الصناعي", "Industrial control"] },
  { id: "plc", name: ["محاكي PLC", "PLC simulator"], tool: true },
];
export const resourceSeed: Resource[] = [
  {
    id: "mdn",
    name: ["أساسيات تطوير الويب", "MDN Learn Web Development"],
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
  },
  {
    id: "git",
    name: ["دليل جيت", "Git documentation"],
    url: "https://git-scm.com/doc",
  },
  {
    id: "cisco",
    name: ["أكاديمية سيسكو للشبكات", "Cisco Networking Academy"],
    url: "https://www.netacad.com/",
  },
  {
    id: "siemens",
    name: ["موارد الأتمتة الصناعية", "Siemens automation learning"],
    url: "https://www.siemens.com/global/en/products/automation/topic-areas/sce-education-training.html",
  },
  {
    id: "circuits",
    name: ["محاكاة الدوائر", "Tinkercad Circuits"],
    url: "https://www.tinkercad.com/circuits",
  },
];
export const interestOptions: Copy[] = [
  ["بناء مواقع", "Building websites"],
  ["حل مشاكل الشبكات", "Troubleshooting networks"],
  ["تصميم وتركيب الدوائر", "Designing circuits"],
  ["البرمجة", "Coding"],
  ["العمل مع الأجهزة", "Working with hardware"],
  ["تصميم واجهات", "Designing interfaces"],
];
export const goalOptions: Copy[] = [
  ["بناء مشروع", "Build a project"],
  ["إيجاد تدريب عملي", "Find an internship"],
  ["استكشاف مسار مهني", "Explore a career path"],
  ["تطوير مهاراتي", "Improve my skills"],
];
export const trackSeed: Track[] = [
  {
    id: "web",
    title: ["تطوير الويب", "Web development"],
    reason: [
      "تدرّب على بناء موقع بسيط وانشر مشروعك الأول.",
      "Build a simple website and publish your first project.",
    ],
    interest: "0",
    spec: "0",
    goal: "0",
    stages: [
      {
        id: "web-basics",
        title: ["أساسيات الويب", "Web foundations"],
        skills: ["html", "js"],
        resource: "mdn",
      },
      {
        id: "web-project",
        title: ["إدارة مشروعك الأول", "Manage your first project"],
        skills: ["git"],
        resource: "git",
      },
    ],
  },
  {
    id: "net",
    title: ["دعم الشبكات", "Network support"],
    reason: [
      "تدرّب على إعداد شبكة وتشخيص أعطالها.",
      "Practice setting up a network and troubleshooting it.",
    ],
    interest: "1",
    spec: "0",
    goal: "1",
    stages: [
      {
        id: "net-basics",
        title: ["أساسيات الاتصال", "Connectivity foundations"],
        skills: ["network", "ip"],
        resource: "cisco",
      },
      {
        id: "net-lab",
        title: ["معمل الشبكات", "Network lab"],
        skills: ["packet"],
        resource: "cisco",
      },
    ],
  },
  {
    id: "auto",
    title: ["الأتمتة الصناعية", "Industrial automation"],
    reason: [
      "جرّب تصميم دوائر وتشغيل نظام تحكم بالمحاكاة.",
      "Design circuits and simulate a control system.",
    ],
    interest: "2",
    spec: "1",
    goal: "3",
    stages: [
      {
        id: "auto-basics",
        title: ["الدوائر والتحكم", "Circuits and control"],
        skills: ["circuits"],
        resource: "circuits",
      },
      {
        id: "auto-lab",
        title: ["محاكاة نظام تحكم", "Control system simulation"],
        skills: ["automation", "plc"],
        resource: "siemens",
      },
    ],
  },
];
export const schools: Copy[] = [
  ["مدرسة وي للتكنولوجيا التطبيقية", "WE Applied Technology School"],
  ["مدرسة السويدي للتكنولوجيا التطبيقية", "Elsewedy Applied Technology School"],
  ["مدرسة العربي للتكنولوجيا التطبيقية", "El Araby Applied Technology School"],
  ["مدرسة غبور للتكنولوجيا التطبيقية", "Ghabbour Applied Technology School"],
  ["مدرسة تكنولوجيا تطبيقية أخرى", "Another Applied Technology School"],
];
const regions: Copy[] = [
  ["القاهرة", "Cairo"],
  ["الجيزة", "Giza"],
  ["الإسكندرية", "Alexandria"],
  ["الدقهلية", "Dakahlia"],
  ["الشرقية", "Sharqia"],
  ["القليوبية", "Qalyubia"],
  ["البحيرة", "Beheira"],
  ["الغربية", "Gharbia"],
  ["المنوفية", "Monufia"],
  ["كفر الشيخ", "Kafr El Sheikh"],
  ["دمياط", "Damietta"],
  ["بورسعيد", "Port Said"],
  ["الإسماعيلية", "Ismailia"],
  ["السويس", "Suez"],
  ["شمال سيناء", "North Sinai"],
  ["جنوب سيناء", "South Sinai"],
  ["الفيوم", "Fayoum"],
  ["بني سويف", "Beni Suef"],
  ["المنيا", "Minya"],
  ["أسيوط", "Asyut"],
  ["سوهاج", "Sohag"],
  ["قنا", "Qena"],
  ["الأقصر", "Luxor"],
  ["أسوان", "Aswan"],
  ["البحر الأحمر", "Red Sea"],
  ["الوادي الجديد", "New Valley"],
  ["مطروح", "Matrouh"],
];
const steps: {
  title: Copy;
  desc: Copy;
  icon: "book" | "spark" | "code" | "compass";
}[] = [
  {
    title: ["الدراسة", "Study"],
    desc: [
      "اختر بيانات مدرستك ودراستك الحالية.",
      "Tell us about your school and current studies.",
    ],
    icon: "book",
  },
  {
    title: ["الاهتمامات", "Interests"],
    desc: [
      "اختر الأنشطة وطريقة العمل التي تفضّلها.",
      "Choose the activities and work style you prefer.",
    ],
    icon: "spark",
  },
  {
    title: ["المهارات", "Skills"],
    desc: [
      "اختر المهارات والأدوات التي تعرفها وحدّد مستواك.",
      "Choose the skills and tools you know and select your level.",
    ],
    icon: "code",
  },
  {
    title: ["الخبرة والهدف", "Experience & goal"],
    desc: [
      "حدّد هدفك ووقتك، وأضف خبراتك إن وجدت.",
      "Set your goal and availability, and add any experience.",
    ],
    icon: "compass",
  },
];
export const declared: Copy = ["مُصرّح بها ذاتيًا", "Self-declared"];
export const experienceFields = [
  { key: "project", title: ["مشروع سابق", "Previous project"] as Copy },
  { key: "certificate", title: ["شهادة", "Certificate"] as Copy },
  { key: "training", title: ["تدريب", "Training"] as Copy },
] as const;

const signupSteps: Copy[] = [
  ["التسجيل", "Register"],
  ["الترحيب", "Welcome"],
  ...steps.map((s) => s.title),
  ["اختيار المسار", "Choose track"],
  ["الخريطة جاهزة", "Roadmap ready"],
];
export function SignupProgress({ index }: { index: number }) {
  const t = useText();
  return (
    <section
      className={`${panel} mb-5 p-4`}
      aria-label={t(["تقدّم التسجيل", "Sign-up progress"])}
    >
      <div className="mb-2 flex flex-wrap justify-between gap-2 text-sm font-semibold">
        <span className="text-sea">
          {t(["الخطوة", "Step"])} {index + 1} {t(["من", "of"])}{" "}
          {signupSteps.length}
        </span>
        <span className="text-muted">{t(signupSteps[index])}</span>
      </div>
      <div
        role="progressbar"
        aria-label={t(["تقدّم التسجيل", "Sign-up progress"])}
        aria-valuemin={0}
        aria-valuemax={signupSteps.length}
        aria-valuenow={index + 1}
        className="grid grid-cols-8 gap-1.5"
      >
        {signupSteps.map((s, i) => (
          <span
            key={s[1]}
            className={`h-2 rounded-full ${i <= index ? "bg-progress" : "bg-line"}`}
          />
        ))}
      </div>
    </section>
  );
}
export function JourneyMilestone({
  track,
  name,
}: {
  track?: Track;
  name?: string;
}) {
  const t = useText(),
    ready = !!track;
  return (
    <div className="mx-auto max-w-2xl">
      <SignupProgress index={ready ? 7 : 1} />
      <div className={`${panel} p-6 md:p-8`}>
        <span className="mb-4 grid size-12 place-items-center rounded-xl bg-foam text-sea">
          <Icon name={ready ? "check" : "spark"} />
        </span>
        <Heading
          title={
            ready
              ? t(["خريطة التعلّم جاهزة", "Your roadmap is ready"])
              : name
                ? `${t(["أهلًا،", "Welcome,"])} ${name}`
                : t(["أهلًا بك في ATS Connect", "Welcome to ATS Connect"])
          }
          subtitle={
            track
              ? `${t(["مسارك", "Your track"])} · ${t(track.title)}`
              : t([
                  "أجب عن أربع مجموعات قصيرة من الأسئلة لنقترح مسارًا يناسبك.",
                  "Answer four short sets of questions to find a track that suits you.",
                ])
          }
        />
        {track?.stages[0] && (
          <p className="mb-5 rounded-lg bg-paper p-3 text-sm font-semibold text-sea">
            {t(["أول مرحلة", "First stage"])} · {t(track.stages[0].title)}
          </p>
        )}
        <div className="flex flex-wrap gap-3">
          <a
            className={secondary}
            href={link(ready ? "track-result" : "register")}
          >
            {backArrow}
            {t(["رجوع", "Back"])}
          </a>
          <a
            className={primary}
            href={link(ready ? "dashboard" : "onboarding")}
          >
            {t(
              ready
                ? ["اذهب إلى لوحة الطالب", "Go to dashboard"]
                : ["ابدأ إعداد رحلتك", "Start your setup"],
            )}
            {arrow}
          </a>
        </div>
      </div>
    </div>
  );
}

export function Onboarding({
  data,
  set,
  finish,
  skills,
}: {
  data: Journey;
  set: (d: Journey) => void;
  finish: () => void;
  skills: Skill[];
}) {
  const t = useText(),
    ref = useRef<HTMLHeadingElement>(null),
    [error, setError] = useState(false);
  const step = data.step,
    current = steps[step];
  const update = <K extends keyof Journey>(key: K, value: Journey[K]) =>
    set({ ...data, [key]: value });
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
  }, [step]);
  function move(next: number) {
    setError(false);
    update("step", next);
    window.scrollTo(0, 0);
  }
  function next() {
    const valid = [
      !!(data.school && data.spec && data.year && data.region),
      !!(data.interests.length && data.work),
      true,
      !!(data.goal && data.hours && data.english),
    ][step];
    if (!valid) {
      setError(true);
      return;
    }
    if (step === 3) finish();
    else move(step + 1);
  }
  const dropdown = (
    key:
      | "school"
      | "spec"
      | "year"
      | "region"
      | "work"
      | "goal"
      | "hours"
      | "english",
    title: Copy,
    options: Copy[],
  ) => (
    <Field label={t(title)}>
      <IndexSelect
        name={key}
        options={options}
        all={t(["اختر", "Select"])}
        value={data[key]}
        change={(v) => update(key, v)}
      />
    </Field>
  );
  const toggleSkill = (id: string) => {
    const selected = { ...data.skills };
    if (id in selected) delete selected[id];
    else selected[id] = "0";
    update("skills", selected);
  };
  return (
    <div className="mx-auto max-w-4xl">
      <SignupProgress index={step + 2} />
      <Heading
        title={t(["إعداد رحلتك", "Set up your journey"])}
        subtitle={t([
          "أربع خطوات تساعدك في اختيار مسار مناسب.",
          "Four steps to find a track that suits you.",
        ])}
      />
      <section
        className={`${panel} mb-6 p-4 md:p-6`}
        aria-label={t(["تقدّم الإعداد", "Onboarding progress"])}
      >
        <div className="mb-3 flex justify-between gap-2 text-sm font-semibold">
          <span className="text-sea">
            {t(["الخطوة", "Step"])} {step + 1} {t(["من", "of"])} 4
          </span>
          <span className="text-muted">{t(current.title)}</span>
        </div>
        <div
          role="progressbar"
          aria-label={t(["خطوات الإعداد", "Onboarding steps"])}
          aria-valuemin={0}
          aria-valuemax={4}
          aria-valuenow={step + 1}
          className="grid grid-cols-4 gap-2"
        >
          {steps.map((_, i) => (
            <span
              key={i}
              className={`h-2 rounded-full ${i <= step ? "bg-progress" : "bg-line"}`}
            />
          ))}
        </div>
        <ol className="mt-3 grid grid-cols-4 gap-1 text-sm">
          {steps.map((s, i) => (
            <li
              key={i}
              aria-current={i === step ? "step" : undefined}
              className={i === step ? "font-bold text-sea" : "text-muted"}
            >
              {t(s.title)}
            </li>
          ))}
        </ol>
      </section>
      <form
        className={`${panel} p-4 md:p-8`}
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <div className="mb-6 flex items-start gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-foam text-sea">
            <Icon name={current.icon} />
          </span>
          <div>
            <h2
              ref={ref}
              tabIndex={-1}
              className="text-xl font-bold outline-none"
            >
              {t(current.title)}
            </h2>
            <p className="mt-1 text-sm text-muted">{t(current.desc)}</p>
          </div>
        </div>
        {error && (
          <div className="mb-4">
            <Status error>
              {t([
                "أكمل الاختيارات المطلوبة للمتابعة.",
                "Complete the required selections to continue.",
              ])}
            </Status>
          </div>
        )}
        {step === 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {dropdown("school", ["المدرسة", "School"], schools)}
            {dropdown("spec", ["التخصص", "Specialization"], specialties)}
            {dropdown("year", ["الصف الدراسي", "Academic year"], years)}
            {dropdown("region", ["المحافظة", "Governorate"], regions)}
          </div>
        )}
        {step === 1 && (
          <div className="grid gap-5">
            <fieldset>
              <legend className="mb-2 text-sm font-semibold">
                {t(["أنشطة تستمتع بها", "Activities you enjoy"])}
              </legend>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((name, i) => (
                  <Chip
                    key={i}
                    selected={data.interests.includes(String(i))}
                    action={() =>
                      update(
                        "interests",
                        data.interests.includes(String(i))
                          ? data.interests.filter((x) => x !== String(i))
                          : [...data.interests, String(i)],
                      )
                    }
                  >
                    {t(name)}
                  </Chip>
                ))}
              </div>
            </fieldset>
            {dropdown(
              "work",
              ["نوع العمل المفضّل", "Preferred work type"],
              [
                ["عمل ميداني", "On-site"],
                ["عمل عن بُعد", "Remote"],
                ["عمل هجين", "Hybrid"],
                ["لا أفضّل نوعًا محددًا", "No preference"],
              ],
            )}
          </div>
        )}
        {step === 2 && (
          <div className="grid gap-5">
            {[false, true].map((tool) => (
              <fieldset key={String(tool)}>
                <legend className="mb-2 text-sm font-semibold">
                  {tool ? t(["الأدوات", "Tools"]) : t(["المهارات", "Skills"])}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {skills
                    .filter((s) => !!s.tool === tool)
                    .map((s) => (
                      <Chip
                        key={s.id}
                        selected={s.id in data.skills}
                        action={() => toggleSkill(s.id)}
                      >
                        {t(s.name)}
                      </Chip>
                    ))}
                </div>
              </fieldset>
            ))}
            {skills.some((s) => s.id in data.skills) ? (
              <div className="grid gap-3 rounded-xl bg-paper p-4 sm:grid-cols-2">
                {skills
                  .filter((s) => s.id in data.skills)
                  .map((s) => (
                    <Field
                      key={s.id}
                      label={`${t(s.name)} · ${t(["المستوى", "Level"])}`}
                    >
                      <IndexSelect
                        name={s.id}
                        options={levels}
                        value={data.skills[s.id]}
                        change={(v) =>
                          update("skills", { ...data.skills, [s.id]: v })
                        }
                      />
                    </Field>
                  ))}
              </div>
            ) : (
              <p className="text-sm text-muted">
                {t([
                  "يمكنك المتابعة دون اختيار مهارات.",
                  "You can continue without choosing skills.",
                ])}
              </p>
            )}
          </div>
        )}
        {step === 3 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {experienceFields.map((f) => (
              <Field
                key={f.key}
                label={`${t(f.title)} ${t(["(اختياري)", "(optional)"])}`}
              >
                <input
                  className={input}
                  maxLength={100}
                  placeholder={t(["الاسم فقط", "Name only"])}
                  value={data[f.key]}
                  onChange={(e) => update(f.key, e.target.value)}
                />
              </Field>
            ))}
            {dropdown("goal", ["الهدف الرئيسي", "Main goal"], goalOptions)}
            {dropdown(
              "hours",
              ["الساعات أسبوعيًا", "Weekly hours"],
              [
                ["ساعة إلى ساعتين", "1–2 hours"],
                ["٣ إلى ٥ ساعات", "3–5 hours"],
                ["٦ إلى ١٠ ساعات", "6–10 hours"],
                ["أكثر من ١٠ ساعات", "More than 10 hours"],
              ],
            )}
            {dropdown("english", ["مستوى الإنجليزية", "English level"], levels)}
          </div>
        )}
        <div className="mt-6 grid gap-2 border-t border-line pt-4 sm:flex sm:flex-wrap sm:items-center sm:justify-between">
          <div className="grid grid-cols-2 gap-2 sm:flex">
            {step > 0 ? (
              <button
                className={secondary}
                type="button"
                onClick={() => move(step - 1)}
              >
                {backArrow}
                {t(["رجوع", "Back"])}
              </button>
            ) : (
              <a className={secondary} href={link("welcome")}>
                {backArrow}
                {t(["رجوع", "Back"])}
              </a>
            )}
            <button className={primary} type="submit">
              {t(
                step === 3
                  ? ["عرض المسارات", "See tracks"]
                  : ["التالي", "Next"],
              )}
              {arrow}
            </button>
          </div>
          <button
            type="button"
            className={textButton}
            onClick={() => go("dashboard/onboarding-saved")}
          >
            {t(["حفظ والمتابعة لاحقًا", "Save and continue later"])}
          </button>
        </div>
      </form>
    </div>
  );
}
function Chip({
  selected,
  action,
  children,
}: {
  selected: boolean;
  action: () => void;
  children: string;
}) {
  return (
    <button
      type="button"
      onClick={action}
      aria-pressed={selected}
      className={`flex min-h-11 items-center gap-2 rounded-full border px-3 text-sm font-semibold ${selected ? "border-sea bg-foam text-navy" : "border-line bg-white text-sea hover:bg-paper"}`}
    >
      {selected && <Icon name="check" size={16} />} {children}
    </button>
  );
}

export function TrackResult({
  data,
  tracks,
  skills,
  choose,
}: {
  data: Journey;
  tracks: Track[];
  skills: Skill[];
  choose: (id: string) => void;
}) {
  const t = useText();
  const matches = (track: Track) =>
    track.stages.flatMap((s) => s.skills).filter((s) => s in data.skills)
      .length;
  const score = (track: Track) =>
    Number(data.interests.includes(track.interest)) * 4 +
    Number(track.spec === data.spec) * 2 +
    Number(track.goal === data.goal) * 2 +
    matches(track);
  const sorted = [...tracks].sort((a, b) => score(b) - score(a));
  const suggested = sorted.slice(0, 3);
  const extra = sorted.slice(3);
  const card = (track: Track) => (
    <article className={`${panel} flex min-w-0 flex-col p-5`} key={track.id}>
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="grid size-11 place-items-center rounded-xl bg-foam text-sea">
          <Icon name="route" />
        </span>
        {track.id === data.track && (
          <Badge>{t(["المسار الحالي", "Current track"])}</Badge>
        )}
      </div>
      <h2 className="text-xl font-bold">{t(track.title)}</h2>
      <p className="mb-4 mt-2 text-sm leading-6 text-muted">
        {t(
          data.interests.includes(track.interest)
            ? [
                "يتوافق مع أحد الأنشطة التي اخترتها.",
                "Matches an activity you selected.",
              ]
            : matches(track)
              ? [
                  "يبني على مهارة اخترتها أثناء الإعداد.",
                  "Builds on a skill you selected.",
                ]
              : track.spec === data.spec
                ? [
                    "يتناسب مع تخصصك الدراسي.",
                    "Aligns with your specialization.",
                  ]
                : track.goal === data.goal
                  ? ["يدعم هدفك الرئيسي.", "Supports your main goal."]
                  : track.reason,
        )}
      </p>
      <h3 className="mb-2 text-sm font-semibold">
        {t(["المهارات المطلوبة", "Required skills"])}
      </h3>
      <div className="mb-5 flex flex-wrap gap-1.5">
        {[...new Set(track.stages.flatMap((s) => s.skills))].map((id) => {
          const skill = skills.find((s) => s.id === id);
          return skill && <Badge key={id}>{t(skill.name)}</Badge>;
        })}
      </div>
      <button
        className={`${track.id === data.track ? secondary : primary} mt-auto w-fit`}
        onClick={() => choose(track.id)}
      >
        {t(
          track.id === data.track
            ? ["متابعة بهذا المسار", "Continue with this track"]
            : ["اختيار المسار", "Choose track"],
        )}
        {arrow}
      </button>
    </article>
  );
  return (
    <>
      <SignupProgress index={6} />
      <Heading
        title={t(["المسارات المقترحة", "Suggested tracks"])}
        subtitle={t([
          "اختر مسارًا الآن. يمكنك تغييره لاحقًا.",
          "Choose a track now. You can change it later.",
        ])}
        action={
          <a className={secondary} href={link("onboarding")}>
            {backArrow}
            {t(["الرجوع للإجابات", "Back to answers"])}
          </a>
        }
      />
      {suggested.length ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {suggested.map(card)}
        </div>
      ) : (
        <Empty
          text={t([
            "لا توجد مسارات متاحة بعد.",
            "No tracks are available yet.",
          ])}
        />
      )}
      {!!extra.length && (
        <details className="mt-5">
          <summary className={textButton}>
            {t(["مسارات أخرى", "Other tracks"])}
          </summary>
          <div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {extra.map(card)}
          </div>
        </details>
      )}
    </>
  );
}

const statusNames: Record<SkillState, Copy> = {
  next: ["تالية", "Next"],
  working: ["قيد التقدّم", "In progress"],
  done: ["مكتملة", "Completed"],
};
export function roadmapProgress(track: Track, data: Journey, skills: Skill[]) {
  const all = track.stages
    .flatMap((stage) =>
      stage.skills.map((id) => ({
        stage,
        id,
        key: `${track.id}/${stage.id}/${id}`,
        skill: skills.find((s) => s.id === id),
      })),
    )
    .filter((row) => row.skill);
  const state = (key: string) => data.progress[key] ?? "next";
  const next =
    all.find((s) => state(s.key) === "working") ??
    all.find((s) => state(s.key) === "next");
  const totalComplete = all.filter((s) => state(s.key) === "done").length;
  const completedStages = track.stages
    .filter((stage) => {
      const rows = all.filter((s) => s.stage.id === stage.id);
      return rows.length && rows.every((s) => state(s.key) === "done");
    })
    .map((s) => s.id);
  return {
    all,
    state,
    next,
    totalComplete,
    completedStages,
    total: all.length,
  };
}
export function Roadmap({
  data,
  track,
  skills,
  resources,
  update,
}: {
  data: Journey;
  track?: Track;
  skills: Skill[];
  resources: Resource[];
  update: (progress: Journey["progress"]) => void;
}) {
  const t = useText();
  if (!track)
    return (
      <>
        <Heading title={t(["خريطة التعلّم", "Learning roadmap"])} />
        <Empty
          text={t([
            "اختر مسارًا لعرض خريطة التعلّم.",
            "Choose a track to see your learning roadmap.",
          ])}
          action={
            <a
              className={primary}
              href={link(data.finished ? "track-result" : "onboarding")}
            >
              {t(
                data.finished
                  ? ["عرض المسارات", "See tracks"]
                  : ["ابدأ الإعداد", "Start onboarding"],
              )}
              {arrow}
            </a>
          }
        />
      </>
    );
  const { all, state, next, totalComplete } = roadmapProgress(
    track,
    data,
    skills,
  );
  const nextResource = resources.find((r) => r.id === next?.stage.resource);
  return (
    <div className="mx-auto max-w-5xl">
      <Heading
        title={t(["خريطة التعلّم", "Learning roadmap"])}
        subtitle={t(track.title)}
        action={
          <a className={secondary} href={link("track-result")}>
            {t(["تغيير المسار", "Change track"])}
          </a>
        }
      />
      {next?.skill ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-foam p-4 md:p-6">
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-sea">
              <Icon name="compass" />
            </span>
            <div>
              <p className="text-sm font-semibold text-sea">
                {t(["خطوتك التالية", "Your next step"])}
              </p>
              <h2 className="mt-1 text-xl font-bold">{t(next.skill.name)}</h2>
              <p className="mt-1 text-sm text-navy">{t(next.stage.title)}</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {nextResource && (
              <a
                className={textButton}
                href={nextResource.url}
                target="_blank"
                rel="noreferrer"
              >
                {t(["فتح المصدر", "Open resource"])}
                <Icon name="external" size={16} />
              </a>
            )}
            <button
              className={primary}
              onClick={() =>
                update({
                  ...data.progress,
                  [next.key]: state(next.key) === "next" ? "working" : "done",
                })
              }
            >
              {t(
                state(next.key) === "next"
                  ? ["ابدأ التعلّم", "Start learning"]
                  : ["تحديد كمكتملة", "Mark complete"],
              )}
            </button>
          </div>
        </div>
      ) : (
        all.length > 0 && (
          <div className="mb-6">
            <Status>
              {t([
                "أكملت جميع مهارات المسار.",
                "You completed all skills in this track.",
              ])}
            </Status>
          </div>
        )
      )}
      {!all.length && (
        <Empty
          text={t([
            "لا توجد مهارات في هذا المسار بعد.",
            "This track has no skills yet.",
          ])}
        />
      )}
      <div className="mb-5 flex flex-wrap justify-between gap-2">
        <h2 className="text-xl font-bold">
          {t(["مراحل المسار", "Track stages"])}
        </h2>
        <p className="text-sm font-semibold text-muted">
          {totalComplete} / {all.length}{" "}
          {t(["مهارات مكتملة", "skills completed"])}
        </p>
      </div>
      <ol className="relative ms-4 grid gap-5 border-s-2 border-line ps-6 sm:ps-8">
        {track.stages.map((stage, index) => {
          const resource = resources.find((r) => r.id === stage.resource);
          return (
            <li
              key={stage.id}
              className={`${panel} relative min-w-0 p-4 sm:p-5`}
            >
              <span className="absolute -start-11 top-4 grid size-8 place-items-center rounded-full border border-line bg-white text-sm font-bold text-sea sm:-start-13">
                {index + 1}
              </span>
              <h3 className="mb-3 text-lg font-bold">{t(stage.title)}</h3>
              <ul className="divide-y divide-line">
                {all
                  .filter((s) => s.stage.id === stage.id)
                  .map((row) => (
                    <li
                      key={row.key}
                      className="flex flex-wrap items-center justify-between gap-3 py-3"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold">
                            {t(row.skill!.name)}
                          </p>
                          <Badge>{t(statusNames[state(row.key)])}</Badge>
                        </div>
                        {resource && (
                          <a
                            href={resource.url}
                            target="_blank"
                            rel="noreferrer"
                            className={`${textButton} text-start`}
                          >
                            {t(resource.name)}
                            <Icon name="external" size={16} />
                          </a>
                        )}
                      </div>
                      <label className="w-full max-w-44 sm:w-auto">
                        <span className="sr-only">
                          {t(["حالة المهارة", "Skill status"])} ·{" "}
                          {t(row.skill!.name)}
                        </span>
                        <select
                          className={input}
                          value={state(row.key)}
                          onChange={(e) =>
                            update({
                              ...data.progress,
                              [row.key]: e.target.value as SkillState,
                            })
                          }
                        >
                          {Object.entries(statusNames).map(([k, name]) => (
                            <option key={k} value={k}>
                              {t(name)}
                            </option>
                          ))}
                        </select>
                      </label>
                    </li>
                  ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
