/**
 * Generates the /fr/ and /ar/ entry pages.
 *
 * They are generated rather than hand-maintained so the three language versions
 * cannot drift apart in their head tags — the hreflang cluster in particular has
 * to name every version including itself, and keeping that correct by hand
 * across three files is how hreflang usually ends up broken.
 *
 * Each locale is a real URL rather than a client-side toggle, because a language
 * that only exists after a click is a language Google never sees.
 */
import { writeFileSync, mkdirSync } from "node:fs";

const ORIGIN = "https://www.zyadhusseini.com";

const LOCALES = {
  fr: {
    lang: "fr",
    dir: "ltr",
    path: "/fr/",
    title: "Zyad Husseini — Analyste de données & Économiste",
    description:
      "Zyad Husseini — analyste de données, économiste et entrepreneur. MSc Data Analytics à Kedge Business School. Power BI, Python, SQL. Basé entre la France et l'Égypte.",
    jobTitle: "Analyste de données et économiste",
    personDescription:
      "Analyste de données, économiste et entrepreneur travaillant entre la France et l'Égypte. Étudiant en MSc Data Analytics à Kedge Business School, licencié en économétrie et économie quantitative de l'Université américaine du Caire.",
    noscript:
      "Ce site présente le portfolio de Zyad Husseini — analyste de données, économiste et entrepreneur travaillant entre la France et l'Égypte. La version complète nécessite JavaScript.",
    noscriptLink: "Voir la version anglaise",
  },
  ar: {
    lang: "ar",
    dir: "rtl",
    path: "/ar/",
    title: "زياد حسيني — محلل بيانات واقتصادي",
    description:
      "زياد حسيني — محلل بيانات واقتصادي ورائد أعمال. ماجستير تحليل البيانات من Kedge Business School. Power BI وPython وSQL. يعمل بين فرنسا ومصر.",
    jobTitle: "محلل بيانات واقتصادي",
    personDescription:
      "محلل بيانات واقتصادي ورائد أعمال يعمل بين فرنسا ومصر. يدرس الماجستير في تحليل البيانات بكلية Kedge Business School، وحاصل على بكالوريوس الاقتصاد القياسي والاقتصاد الكمي من الجامعة الأمريكية بالقاهرة.",
    noscript:
      "يعرض هذا الموقع أعمال زياد حسيني — محلل بيانات واقتصادي ورائد أعمال يعمل بين فرنسا ومصر. النسخة الكاملة تتطلب تفعيل JavaScript.",
    noscriptLink: "الانتقال إلى النسخة الإنجليزية",
  },
};

/** Every version names every other version, plus itself, plus x-default. */
const ALTERNATES = [
  { hreflang: "en", href: `${ORIGIN}/` },
  { hreflang: "fr", href: `${ORIGIN}/fr/` },
  { hreflang: "ar", href: `${ORIGIN}/ar/` },
  { hreflang: "x-default", href: `${ORIGIN}/` },
];

const alternateTags = ALTERNATES.map(
  (a) => `    <link rel="alternate" hreflang="${a.hreflang}" href="${a.href}" />`,
).join("\n");

for (const [code, L] of Object.entries(LOCALES)) {
  const url = `${ORIGIN}${L.path}`;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: L.lang === "ar" ? "زياد حسيني" : "Zyad Husseini",
    alternateName:
      L.lang === "ar"
        ? ["Zyad Husseini", "Ziad Husseini", "Zeyad Husseini", "Ziyad Husseini"]
        : ["Ziad Husseini", "Zeyad Husseini", "Ziyad Husseini"],
    url,
    image: `${ORIGIN}/assets/zyad-husseini.jpg`,
    jobTitle: L.jobTitle,
    description: L.personDescription,
    sameAs: [
      "https://www.linkedin.com/in/zyadmhr/",
      "https://github.com/ZyadHusseini",
      "https://linktr.ee/zyadmhrhusseini",
    ],
    // The English page is the canonical description of the entity; these
    // localised nodes point back at it rather than competing as a second person.
    mainEntityOfPage: { "@type": "WebPage", "@id": `${ORIGIN}/` },
  };

  const html = `<!doctype html>
<html lang="${L.lang}" dir="${L.dir}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${L.title}</title>
    <meta name="description" content="${L.description}" />
    <link rel="canonical" href="${url}" />
${alternateTags}
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <meta property="og:type" content="profile" />
    <meta property="og:locale" content="${L.lang === "ar" ? "ar_EG" : "fr_FR"}" />
    <meta property="og:title" content="${L.title}" />
    <meta property="og:description" content="${L.description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${ORIGIN}/assets/og-image.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${L.title}" />
    <meta name="twitter:description" content="${L.description}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <script type="application/ld+json">
${JSON.stringify(person, null, 2)}
    </script>
  </head>
  <body class="bg-bg-primary">
    <div id="root"></div>
    <noscript>
      <div style="max-width:40rem;margin:4rem auto;padding:0 1.5rem;color:#cbd5e1;font-family:system-ui,sans-serif">
        <h1 style="color:#fff">${person.name}</h1>
        <p>${L.noscript}</p>
        <p><a style="color:#67e8f9" href="/">${L.noscriptLink}</a></p>
      </div>
    </noscript>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;
  mkdirSync(code, { recursive: true });
  writeFileSync(`${code}/index.html`, html);
  console.log(`Locale entry built: /${code}/  (lang=${L.lang} dir=${L.dir})`);
}
