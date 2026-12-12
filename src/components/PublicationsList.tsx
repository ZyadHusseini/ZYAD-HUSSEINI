import { motion } from "framer-motion";
import { ExternalLink, Fingerprint, GraduationCap } from "lucide-react";
import { identity, publications } from "../data/localized";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Published work, each entry resolving through its DOI rather than through a
 * file on this domain.
 *
 * The DOI is the point: it is registered with DataCite, harvested by OpenAIRE
 * and read by Google Scholar, and it keeps resolving whether or not this site
 * does. Linking out to it, and to the ORCID record that collects them, is what
 * ties this page into the scholarly graph instead of leaving it asserting
 * credentials about itself.
 *
 * Co-authors are listed in full, with Zyad emphasised rather than isolated.
 */
export default function PublicationsList() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE }}
      className="mx-auto mt-20 max-w-4xl"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">
            Published <span className="text-brand-ochre">Work</span>
          </h3>
          <p className="mt-2 text-sm text-slate-400">
            {publications.length} papers on Zenodo, each with a registered DOI and indexed
            under my ORCID record.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
        <a
          href={identity.scholar}
          target="_blank"
          rel="noreferrer me"
          className="glass inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-brand-ochre/50"
        >
          <GraduationCap className="h-4 w-4 text-brand-ochre" aria-hidden />
          Google Scholar
        </a>
        <a
          href={identity.orcid}
          target="_blank"
          rel="noreferrer me"
          className="glass inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-brand-ochre/50"
        >
          <Fingerprint className="h-4 w-4 text-brand-ochre" aria-hidden />
          ORCID {identity.orcidId}
        </a>
        </div>
      </div>

      <ol className="mt-8 space-y-3">
        {publications.map((pub) => (
          <li key={pub.doi}>
            <a
              href={`https://doi.org/${pub.doi}`}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-xl border border-white/10 bg-white/[0.03] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-ochre/40 hover:bg-white/[0.06]"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="text-sm font-semibold leading-snug text-white">{pub.title}</p>
                <ExternalLink
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-600 transition-colors group-hover:text-brand-ochre"
                  aria-hidden
                />
              </div>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {pub.authors.map((a, i) => (
                  <span key={a}>
                    {i > 0 && ", "}
                    <span className={a.includes("Husseini") ? "font-medium text-slate-200" : ""}>
                      {a}
                    </span>
                  </span>
                ))}
                {" · "}
                {pub.year}
              </p>

              <p className="mt-1.5 text-xs text-slate-500">{pub.venue}</p>
              <p className="mt-2.5 font-mono text-[11px] text-brand-ochre/80">doi:{pub.doi}</p>
            </a>
          </li>
        ))}
      </ol>
    </motion.div>
  );
}
