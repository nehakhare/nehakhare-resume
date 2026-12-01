import PrintButton from "./PrintButton";

export const metadata = {
  title: "Résumé — Neha Khare",
  alternates: { canonical: "/resume" },
};

// Résumé content. Edit the data below; the layout further down renders it.

const summary =
  "Software Engineer II with 10+ years of experience building and operating cloud-native " +
  "services and data platforms at scale. Currently in Microsoft's Azure Customer Experience " +
  "Platform (CXP), driving reliability, performance, and compliance across customer-facing " +
  "services in Engage Center. Strong background in distributed systems, service modernization, " +
  "large-scale data processing, and cross-team collaboration across engineering, PM, support, " +
  "and privacy. Passionate about solving real-world problems in core software engineering, " +
  "big data, and cloud technologies.";

const jobs = [
  {
    role: "Software Engineer II",
    company: "Microsoft, Azure Customer Experience Platform (Engage Center / Aries)",
    dates: "October 2021 – Present",
    loc: "Redmond, WA",
    bullets: [
      {
        label: "Customer Activity (CPOE):",
        text:
          "Developed and maintained a customer-facing reporting and analytics experience surfacing " +
          "service consumption, support cases, learning, and agreement data. Shipped multiple " +
          "production fixes (multi-agreement selection, consumption reporting accuracy, " +
          "hours/minutes conversion, Partner Cases authorization resiliency), advancing service " +
          "SLO and incident-mitigation goals.",
      },
      {
        label: "Data discrepancy triage:",
        text:
          "Established a repeatable process for validating customer-reported discrepancies against " +
          "source-of-truth systems (CDS, Support Delivery), demonstrating that many reported " +
          "defects were expectation mismatches rather than product bugs and reducing engineering " +
          "time spent on false positives.",
      },
      {
        label: "Phoenix performance optimization:",
        text:
          "Diagnosed a bottleneck where validation for <100 component codes returned tens of " +
          "thousands of records; drove batch-lookup, caching, and ingestion-reuse strategy to cut " +
          "API call volume and throttling risk.",
      },
      {
        label: "Newsletter Service modernization:",
        text:
          "Supported migration of newsletter functionality from legacy Services Hub into Engage " +
          "Center, investigated large-scale subscriber migration issues, and coordinated live-site " +
          "(Sev-3) incident response.",
      },
      {
        label: "GDPR / EU Data Boundary (EUDB):",
        text:
          "Contributed to privacy and compliance initiatives — regional data separation design, " +
          "data classification, and multi-region deployment readiness; drove GDPR " +
          "reviewer/ownership updates.",
      },
      {
        label: "Reliability & operations:",
        text:
          "Owned production deployments and release approvals, investigated live-site incidents " +
          "(IcM), led root-cause analysis, and built monitoring/knowledge-sharing improvements to " +
          "reduce recurring customer issues.",
      },
    ],
  },
  {
    role: "Software Developer",
    company: "Cerner Corporation (Revenue Cycle)",
    dates: "April 2020 – October 2021",
    loc: "Kansas City, MO",
    bullets: [
      {
        text:
          "Built scheduling features for Authorizations, enabling users to select appointment " +
          "date/time based on Service Level Agreements across multiple workflows, using Java and React.",
      },
    ],
  },
  {
    role: "Software Developer Intern",
    company: "Syneren Technologies",
    dates: "July 2019 – December 2019",
    loc: "Virginia, US",
    bullets: [
      {
        text:
          "Developed the System Analysis Tool (SAT) performing Business Case Analysis to evaluate " +
          "approved cloud hosting alternatives ahead of application migration, using Python, Flask, " +
          "SQLAlchemy, Bootstrap, and HTML5/CSS3.",
      },
    ],
  },
  {
    role: "Software Developer",
    company: "Sears Holdings (Sears & Kmart Online)",
    dates: "June 2014 – July 2018",
    loc: "India",
    bullets: [
      {
        text:
          "Maintained the Sears and Kmart websites, triaging ServiceNow issues and collaborating " +
          "with QA; extensive development and analysis reduced and closed the issue backlog by 70%.",
      },
    ],
  },
];

const skills = [
  ["Languages", "C# / .NET, Java, Python, JavaScript (ES6), SQL, PowerShell, HTML, CSS"],
  [
    "Cloud & Platform",
    "Azure Service Fabric, Cosmos DB, Azure Front Door, Service Bus, Managed Identity, " +
      "multi-region deployments (Global + EUDB), AWS EC2",
  ],
  [
    "Data & Analytics",
    "Azure Data Explorer (Kusto), data migration & validation, telemetry analytics, " +
      "MapReduce, Hive, big-data processing",
  ],
  [
    "Reliability & Ops",
    "Geneva (logs/actions), Grafana, Jarvis tracing, IcM, S360, SLO/SLA monitoring, " +
      "production diagnostics",
  ],
  [
    "Eng Systems",
    "Azure DevOps (Boards, Repos, Pipelines), OneBranch, EV2, SafeFly, CI/CD, release " +
      "management, JIT elevation",
  ],
  ["Frameworks", "React, Spring Boot, Flask, RESTful API design, Docker, SQLAlchemy"],
  [
    "Foundations",
    "Distributed systems, object-oriented design, data structures & algorithms, database theory",
  ],
];

const education = [
  {
    degree: "Master of Engineering, Computer Science — University of Cincinnati, OH",
    dates: "Aug 2018 – Dec 2019",
    detail:
      "GPA 3.91 · Coursework: Advanced Algorithms, Cloud Computing, Machine Learning, " +
      "Artificial Intelligence, Database Theory",
  },
  {
    degree: "Bachelor of Engineering, Computer Science — Rajiv Gandhi Technical University, India",
    dates: "May 2010 – May 2014",
    detail:
      "Coursework: Programming, Data Structures & Algorithms, Operating Systems, Computer Networks",
  },
];

const projects = [
  {
    label: "Big Data Weather Analysis:",
    text:
      "Data analysis and processing pipeline over 19 years (2000–2019) of NOAA GHCN station " +
      "data using MapReduce and Hive, surfacing average and median statistics.",
  },
  {
    label: "Weather Forecast REST API:",
    text:
      "Java/Spring Boot RESTful API hosted on AWS EC2 with 5-day forecast visualizations, " +
      "packaged and shared as a Docker container image.",
  },
];

function Bullet({ label, text }) {
  return (
    <li>
      {label && <span className="subgroup">{label} </span>}
      {text}
    </li>
  );
}

export default function Resume() {
  return (
    <main className="page">
      <header>
        <img className="headshot" src="/headshot.png" alt="Neha Khare" width="116" height="116" />
        <h1>Neha Khare</h1>
        <div className="title">Software Engineer II</div>
      </header>
      <div className="contact">
        Redmond, WA &nbsp;|&nbsp;{" "}
        <a
          href="https://www.linkedin.com/in/neha-khare-726a7342/"
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin.com/in/neha-khare
        </a>
      </div>
      <div className="resume-actions no-print">
        <PrintButton />
      </div>

      <section>
        <h2>Summary</h2>
        <p className="summary">{summary}</p>
      </section>

      <section>
        <h2>Professional Experience</h2>
        {jobs.map((job) => (
          <div className="job" key={`${job.company}-${job.dates}`}>
            <div className="job-head">
              <span>
                <span className="role">{job.role}</span> —{" "}
                <span className="company">{job.company}</span>
              </span>
              <span className="dates">{job.dates}</span>
            </div>
            <div className="loc">{job.loc}</div>
            <ul>
              {job.bullets.map((b, i) => (
                <Bullet key={i} {...b} />
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section>
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skills.flatMap(([name, items]) => [
            <div className="k" key={`${name}-k`}>{name}</div>,
            <div key={`${name}-v`}>{items}</div>,
          ])}
        </div>
      </section>

      <section>
        <h2>Education</h2>
        {education.map((e) => (
          <div className="edu-item" key={e.degree}>
            <div className="edu-head">
              <span className="deg">{e.degree}</span>
              <span className="dates">{e.dates}</span>
            </div>
            <div className="edu-sub">{e.detail}</div>
          </div>
        ))}
      </section>

      <section>
        <h2>Selected Projects</h2>
        <ul>
          {projects.map((p) => (
            <Bullet key={p.label} {...p} />
          ))}
        </ul>
      </section>
    </main>
  );
}
