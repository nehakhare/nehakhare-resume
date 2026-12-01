import { siteUrl, linkedInUrl } from "@/lib/site";

export const metadata = {
  title: "Neha Khare — Software Engineer II",
  alternates: { canonical: "/" },
};

// Structured data that tells search engines who this site is about.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Neha Khare",
  url: siteUrl,
  image: `${siteUrl}/headshot.png`,
  jobTitle: "Software Engineer II",
  worksFor: { "@type": "Organization", name: "Microsoft" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of Cincinnati" },
  address: { "@type": "PostalAddress", addressLocality: "Redmond", addressRegion: "WA" },
  sameAs: [linkedInUrl],
};

export default function Home() {
  return (
    <main className="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="hero">
        <img className="hero-avatar" src="/headshot.png" alt="Neha Khare" width="128" height="128" />
        <h1 className="hero-name">Neha Khare</h1>
        <p className="hero-role">Software Engineer II · Microsoft</p>
        <p className="hero-tagline">
          I build reliable, cloud-native services and data platforms at scale —
          working across distributed systems, big data, and customer-facing experiences.
        </p>

        <div className="hero-cta">
          <a className="btn" href="/resume">View résumé</a>
          <a
            className="btn secondary"
            href="https://www.linkedin.com/in/neha-khare-726a7342/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>
    </main>
  );
}
