import { siteMetadata } from "@/lib/siteMetadata";
import { ProfilePhoto } from "@/components/ProfilePhoto";

const WRAP = "mx-auto max-w-[1150px] px-6 sm:px-8";

const nowItems = [
  ["Work", "Member of Technical Staff at Prevalence Health"],
  [
    "Learning",
    "Finding real problems and building real solutions, while getting better at agentic coding, system design, and AWS infrastructure as code.",
  ],
  ["Reading", "Shadow Slave"],
  ["Location", "India, IST (UTC+5:30)"],
  ["Hobby", "Reading novels and listening to music"],
];

const stackGroups = [
  {
    label: "Backend · AI",
    tags: ["Python", "FastAPI", "Django", "SQLAlchemy", "Pydantic", "LangChain", "Gemini", "OpenAI", "Go"],
    accent: true,
  },
  {
    label: "Infra · Cloud",
    tags: ["AWS infra", "GitHub Actions", "PostgreSQL", "Docker", "Linux"],
    accent: false,
  },
  {
    label: "Frontend",
    tags: ["React", "Next.js", "TypeScript", "Vite", "Tailwind"],
    accent: false,
  },
];

const beliefs = [
  "Boring technology is usually the right technology. Reach for the well-understood tool before the exciting one.",
  "Observability is not optional. If you can't see what your system is doing, you're flying blind.",
  "Ship early, learn constantly. Real users will always teach you things your test suite never will.",
  "Writing clarifies thinking. If you can't explain it in plain prose, you don't fully understand it yet.",
];

const usesGroups = [
  {
    label: "Editor · Terminal",
    items: [
      { name: "Claude Code", desc: "Main coding agent, in the terminal and the desktop app." },
      { name: "Orca", desc: "Agent development environment. Each agent gets its own workspace, and I edit files and review code in the same app." },
      { name: "Rex", desc: "Terminal for daily work, on this Mac and on my remote servers." },
      { name: "Zed", desc: "Editor for reading code and quick edits." },
    ],
  },
  {
    label: "Remote setup",
    items: [
      { name: "Hetzner", desc: "Remote servers I work on through Rex." },
      { name: "Tailscale", desc: "Private network that connects my Mac to those servers." },
    ],
  },
  {
    label: "Design",
    items: [
      { name: "Pen", desc: "Design tool for all my screens (pen.dev)." },
    ],
  },
  {
    label: "OS · Hardware",
    items: [
      {
        name: "macOS",
        desc: "My daily driver across work and side projects.",
      },
    ],
  },
  {
    label: "Productivity",
    items: [
      {
        name: "Notion",
        desc: "Planning, notes, and project organization.",
      },
      {
        name: "Obsidian",
        desc: "Personal notes kept as plain Markdown files.",
      },
      {
        name: "Aerospace",
        desc: "Keyboard-first window management.",
      },
      {
        name: "Shottr",
        desc: "Fast screenshots and quick annotations.",
      },
      {
        name: "Raycast",
        desc: "Launcher and command center for everything.",
      },
    ],
  },
  {
    label: "Devtools",
    items: [
      {
        name: "OrbStack",
        desc: "Runs Docker containers locally, lighter than Docker Desktop.",
      },
      {
        name: "Neovim",
        desc: "NVIM for focused editing and code navigation.",
      },
      {
        name: "tmux",
        desc: "Terminal multiplexing for long-running workflows.",
      },
      {
        name: "zoxide",
        desc: "Smarter directory jumping in the terminal.",
      },
      {
        name: "lazygit",
        desc: "Git in the terminal: staging, commits, and branches.",
      },
      {
        name: "gh",
        desc: "GitHub from the command line: pull requests, releases, and the API.",
      },
      {
        name: "uv",
        desc: "Python versions, packages, and projects.",
      },
    ],
  },
];

export default function AboutPage() {
  return (
    <div className={WRAP}>
      <header className="pt-16">
        <div
          className="grid items-start gap-7"
          style={{ gridTemplateColumns: "1fr 160px" }}
        >
          <div>
            <div
              className="type-eyebrow mb-3 flex items-center gap-3 text-accent"
              style={{ letterSpacing: "0.2em" }}
            >
              <span
                className="inline-block h-px w-5 bg-accent opacity-60"
                aria-hidden
              />
              About
            </div>
            <h1 className="font-(family-name:--font-libre-baskerville) text-[clamp(2rem,3.6vw,2.35rem)] leading-[1.2] font-bold text-warm">
              K N Anantha Nandanan
            </h1>
            <p className="type-meta mt-2 uppercase tracking-[0.14em] text-text-dim">
              Member of Technical Staff · Prevalence Health
            </p>
          </div>
          <ProfilePhoto src="/images/profile.JPG" alt="K N Anantha Nandanan" />
        </div>
      </header>

      <section className="mt-6 space-y-4 pb-12">
        {/* Now Card */}
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="px-6 pt-6 pb-1">
            <div className="type-meta mb-1.5 flex items-center gap-2 uppercase tracking-[0.18em] text-accent">
              <span className="inline-block h-px w-4 bg-border" aria-hidden />
              Now
            </div>
          </div>
          <div className="divide-y divide-border px-6">
            {nowItems.map(([label, value]) => (
              <div
                key={label}
                className="grid grid-cols-[80px_1fr] gap-4 py-2 px-2 first:pt-2"
              >
                <div className="type-meta uppercase tracking-[0.14em] text-text-dim">
                  {label}
                </div>
                <div className="type-body leading-[1.75] text-text-mid">
                  {value}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bio Card */}
        <div className="rounded-xl border border-border bg-surface p-7">
          <p className="type-lead mb-4 measure-readable">
            I&apos;m K N Anantha Nandanan, an MTS at Prevalence Health. I work
            on features from start to finish: shaping them from a problem with
            the team, designing the screens, building the backend, and deploying
            it on AWS. Before Prevalence Health, I built QuestCraft, an
            LLM-powered assessment platform for teachers.
          </p>
          <p className="type-lead mb-4 measure-readable">
            Backend systems and infrastructure are my strongest skills. On the
            infrastructure side, that has meant DevOps, self-hosted tooling, and
            lately AWS built with CloudFormation. I care about systems that are legible, observable, and honest about
            their failure modes.
          </p>
          <p className="type-lead mb-6 measure-readable">
            When I&apos;m not building, I write about what I&apos;m learning
            here. I believe in small, sharp tools, slow reading, and shipping
            things that actually work. Outside of tech, I enjoy reading novels
            and listening to music.
          </p>

          <p className="type-lead mb-6 measure-readable text-text-mid">
            If you want to connect, collaborate, or talk about something I&apos;ve
            written, feel free to reach out. I&apos;m always open to meaningful
            conversations and building useful things with good people.
          </p>

          <div className="type-meta mb-3 uppercase tracking-[0.18em] text-text-dim">
            Stack
          </div>
          <div className="flex flex-col gap-3.5">
            {stackGroups.map((group) => (
              <div key={group.label} className="flex flex-col gap-2">
                <div className="type-meta uppercase tracking-[0.18em] text-text-dim">
                  {group.label}
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.tags.map((tag) => (
                    <span
                      key={tag}
                      className={
                        group.accent
                          ? "rounded-full border border-[#4a9eff33] bg-accent-dim px-3 py-1 text-[11px] tracking-[0.05em] text-accent"
                          : "rounded-full border border-border bg-surface-2 px-3 py-1 text-[11px] tracking-[0.05em] text-text-mid transition-colors hover:border-accent hover:text-accent"
                      }
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Beliefs Card */}
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="px-6 pt-6 pb-1">
            <div className="type-meta mb-1.5 flex items-center gap-2 uppercase tracking-[0.18em] text-accent">
              <span className="inline-block h-px w-4 bg-border" aria-hidden />
              Things I believe
            </div>
          </div>
          <div className="divide-y divide-border px-6 pb-6">
            {beliefs.map((item, i) => (
              <div
                key={item}
                className="type-body flex gap-3 py-2 px-2 leading-[1.8] first:pt-2"
              >
                <span className="type-meta w-5 shrink-0 text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-text-mid">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Uses Card */}
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          {usesGroups.map((group, idx) => (
            <div
              key={group.label}
              className={
                idx < usesGroups.length - 1
                  ? "border-b border-border px-5 py-3.5"
                  : "px-5 py-3.5"
              }
            >
              <div className="type-meta mb-2 uppercase tracking-[0.18em] text-text-dim">
                {group.label}
              </div>
              <div className="flex flex-col gap-2">
                {group.items.map(({ name, desc }) => (
                  <div
                    key={name}
                    className="flex flex-wrap gap-2 gap-y-0.5 sm:flex-nowrap sm:gap-4"
                  >
                    <span className="shrink-0 text-[13px] text-[#f5a623]">
                      {name}
                    </span>
                    <span className="type-body leading-[1.65] text-text-dim">
                      {desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-8">
          {siteMetadata.social.map((s) => (
            <a
              key={s.name}
              href={s.href}
              className="type-meta uppercase tracking-[0.14em] text-text-dim no-underline transition-colors hover:text-accent"
            >
              {s.name}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
