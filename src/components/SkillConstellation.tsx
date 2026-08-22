import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/content";
import { liveSkillNodes, projectsForSkill, skillsForProject } from "../data/constellation";

const EASE = [0.22, 1, 0.36, 1] as const;

const SIZE = 720;
const C = SIZE / 2;
const R_SKILL = 168;
const R_PROJECT = 292;

type Selection = { kind: "skill" | "project"; id: string } | null;

/**
 * Skills and projects as a two-ring graph.
 *
 * Positions are derived from each item's index, not randomised: a constellation
 * that reshuffles on every render is disorienting, and stable geometry means a
 * visitor can point at a node and find it again.
 *
 * The graph is decoration over a list that carries the same information — the
 * panel underneath states in words which projects a skill connects to, so the
 * feature still works for anyone who cannot use or see the diagram.
 */
export default function SkillConstellation() {
  const [selected, setSelected] = useState<Selection>(null);

  const layout = useMemo(() => {
    const skills = liveSkillNodes.map((node, i) => {
      // -90° start puts the first node at the top rather than at 3 o'clock.
      const a = (i / liveSkillNodes.length) * Math.PI * 2 - Math.PI / 2;
      return { node, x: C + Math.cos(a) * R_SKILL, y: C + Math.sin(a) * R_SKILL, angle: a };
    });
    const projs = projects.map((project, i) => {
      const a = (i / projects.length) * Math.PI * 2 - Math.PI / 2;
      return { project, x: C + Math.cos(a) * R_PROJECT, y: C + Math.sin(a) * R_PROJECT, angle: a };
    });
    const edges: { skillId: string; projectTitle: string; x1: number; y1: number; x2: number; y2: number }[] = [];
    for (const s of skills) {
      for (const p of projectsForSkill(s.node)) {
        const target = projs.find((x) => x.project.title === p.title);
        if (target) {
          edges.push({
            skillId: s.node.id, projectTitle: p.title,
            x1: s.x, y1: s.y, x2: target.x, y2: target.y,
          });
        }
      }
    }
    return { skills, projs, edges };
  }, []);

  /** Titles lit by the current selection. */
  const activeProjects = useMemo(() => {
    if (!selected) return null;
    if (selected.kind === "skill") {
      const node = liveSkillNodes.find((n) => n.id === selected.id);
      return node ? new Set(projectsForSkill(node).map((p) => p.title)) : null;
    }
    return new Set([selected.id]);
  }, [selected]);

  const activeSkills = useMemo(() => {
    if (!selected) return null;
    if (selected.kind === "skill") return new Set([selected.id]);
    const project = projects.find((p) => p.title === selected.id);
    return project ? new Set(skillsForProject(project).map((n) => n.id)) : null;
  }, [selected]);

  const isEdgeLive = (e: { skillId: string; projectTitle: string }) =>
    !selected ||
    (selected.kind === "skill" ? e.skillId === selected.id : e.projectTitle === selected.id);

  const selectedNode =
    selected?.kind === "skill" ? liveSkillNodes.find((n) => n.id === selected.id) : null;
  const selectedProject =
    selected?.kind === "project" ? projects.find((p) => p.title === selected.id) : null;

  const relatedProjects = selectedNode ? projectsForSkill(selectedNode) : [];
  const relatedSkills = selectedProject ? skillsForProject(selectedProject) : [];

  return (
    <section id="constellation" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div
        className="ambient animate-drift-b absolute -right-40 top-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-5xl px-6">
        <SectionHeading eyebrow="How It Connects" title="Skill Constellation" />

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mt-8 max-w-2xl text-center leading-relaxed text-slate-400"
        >
          Inner ring is skills, outer ring is projects, and every line is a project that
          actually used that skill. Pick any node to light up its connections.
        </motion.p>

        {/* Chips are the real control: they are reachable by keyboard, readable
            on a phone, and do not depend on hitting a small circle. */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {liveSkillNodes.map((n) => {
            const on = selected?.kind === "skill" && selected.id === n.id;
            return (
              <button
                key={n.id}
                type="button"
                onClick={() => setSelected(on ? null : { kind: "skill", id: n.id })}
                aria-pressed={on}
                className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                  on
                    ? "border-cyan-400/60 bg-cyan-400/15 text-white"
                    : "border-white/10 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                {n.label}
              </button>
            );
          })}
          {selected && (
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-slate-500 transition-colors hover:text-white"
            >
              Clear
            </button>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="mt-8"
        >
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="mx-auto block w-full max-w-[42rem]"
            role="img"
            aria-label="Graph connecting skills to the projects that used them. The list below the diagram carries the same information."
          >
            <g stroke="currentColor">
              {layout.edges.map((e, i) => (
                <line
                  key={i}
                  x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2}
                  className={
                    isEdgeLive(e) ? "text-cyan-300/45" : "text-white/[0.045]"
                  }
                  strokeWidth={isEdgeLive(e) && selected ? 1.4 : 0.8}
                />
              ))}
            </g>

            {/* Project nodes */}
            {layout.projs.map(({ project, x, y, angle }) => {
              const live = !activeProjects || activeProjects.has(project.title);
              const isSel = selected?.kind === "project" && selected.id === project.title;
              const right = Math.cos(angle) > -0.1;
              return (
                <g
                  key={project.title}
                  onClick={() =>
                    setSelected(isSel ? null : { kind: "project", id: project.title })
                  }
                  className="cursor-pointer"
                >
                  <circle
                    cx={x} cy={y} r={isSel ? 8 : 6}
                    className={live ? "fill-violet-400" : "fill-slate-700"}
                    opacity={live ? 1 : 0.5}
                  />
                  <text
                    x={x + (right ? 12 : -12)} y={y + 3.5}
                    textAnchor={right ? "start" : "end"}
                    className={`hidden text-[10px] sm:block ${
                      live ? "fill-slate-300" : "fill-slate-600"
                    }`}
                  >
                    {project.title.length > 22 ? `${project.title.slice(0, 21)}…` : project.title}
                  </text>
                </g>
              );
            })}

            {/* Skill nodes */}
            {layout.skills.map(({ node, x, y }) => {
              const live = !activeSkills || activeSkills.has(node.id);
              const isSel = selected?.kind === "skill" && selected.id === node.id;
              return (
                <g
                  key={node.id}
                  onClick={() => setSelected(isSel ? null : { kind: "skill", id: node.id })}
                  className="cursor-pointer"
                >
                  {isSel && <circle cx={x} cy={y} r={18} className="fill-cyan-400/15" />}
                  <circle
                    cx={x} cy={y} r={isSel ? 9 : 7}
                    className={live ? "fill-cyan-300" : "fill-slate-700"}
                    opacity={live ? 1 : 0.55}
                  />
                  <text
                    x={x} y={y - 14} textAnchor="middle"
                    className={`text-[11px] font-medium ${
                      live ? "fill-white" : "fill-slate-600"
                    }`}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* The same relationships in words. */}
        <div className="glass mx-auto mt-8 max-w-2xl p-6">
          {!selected && (
            <p className="text-center text-sm leading-relaxed text-slate-400">
              Nothing selected — every connection is shown. Choose a skill above, or tap a
              node, to see only the projects that used it.
            </p>
          )}

          {selectedNode && (
            <>
              <p className="text-sm font-semibold text-white">
                {selectedNode.label} — {relatedProjects.length}{" "}
                {relatedProjects.length === 1 ? "project" : "projects"}
              </p>
              <ul className="mt-3 space-y-2">
                {relatedProjects.map((p) => (
                  <li key={p.title} className="text-sm leading-relaxed text-slate-400">
                    <span className="font-medium text-slate-200">{p.title}</span>
                    <span className="text-slate-500"> — {p.tools.join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {selectedProject && (
            <>
              <p className="text-sm font-semibold text-white">{selectedProject.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {selectedProject.description}
              </p>
              <p className="mt-3 text-sm text-slate-500">
                Skills: {relatedSkills.map((s) => s.label).join(" · ") || "—"}
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
