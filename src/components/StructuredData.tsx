import { siteUrl } from "@/lib/seo";

const graph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#federico`,
      name: "Federico Ercole",
      givenName: "Federico",
      familyName: "Ercole",
      url: siteUrl,
      image: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/federico-ercole.jpg`,
        width: 800,
        height: 800,
        caption: "Federico Ercole",
      },
      email: "mailto:federico@ercole.dev",
      jobTitle: "Senior Software & Product Engineer",
      description:
        "Senior Software & Product Engineer based in Vienna, Austria, with ten years of experience in real-time AI platforms, large distributed systems on AWS and full-stack product development.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vienna",
        addressCountry: "AT",
      },
      knowsLanguage: ["en", "it", "de", "ro", "fr"],
      knowsAbout: [
        "AI voice agents",
        "Speech-to-text and text-to-speech pipelines",
        "Agentic AI and Model Context Protocol",
        "AWS serverless architecture",
        "Event-driven and distributed systems",
        "Next.js",
        "React",
        "TypeScript",
        "NestJS",
        "Node.js",
        "Workflow automation",
      ],
      sameAs: [
        "https://linkedin.com/in/federicoercole",
        "https://github.com/sercinci",
        "https://uzora.gg",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: siteUrl,
      name: "Federico Ercole",
      isPartOf: { "@id": `${siteUrl}/#website` },
      mainEntity: { "@id": `${siteUrl}/#federico` },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "ErcoleDev",
      inLanguage: "en",
      publisher: { "@id": `${siteUrl}/#federico` },
    },
  ],
};

export const StructuredData = () => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
);
