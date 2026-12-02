import { ClipboardList, Cpu, FileText, FlaskConical, Github, Globe, LockKeyhole, RotateCcw, ShieldCheck } from "lucide-react";
import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";

const website = "https://ubhranipreetish.github.io/SelectiveAgent-Research/";

const links = [
    ["Read Research Report (PDF)", `${website}report/paper/integrated-report.pdf`, FileText],
    ["Research Website", website, Globe],
    ["GitHub Repository", "https://github.com/ubhranipreetish/SelectiveAgent-Research", Github],
];

const metrics = [
    ["448", "sealed evaluation cases"],
    ["224", "sealed scenario families"],
    ["128", "shifted cases in oracle replay"],
    ["64", "inference-time repair pilot cases"],
];

const decisionPath = [
    [ClipboardList, "Request and public evidence", "Inputs include schemas and constraints."],
    [Cpu, "Local proposer", "Qwen3-4B proposes an action and can suggest a question."],
    [RotateCcw, "Bounded repair", "The Phase III pilot allows one retry when public checks flag a defect."],
    [ShieldCheck, "Verifier and route", "B4 checks precede the decision to act, clarify or abstain."],
    [FlaskConical, "Sandbox", "Simulated execution enforces permissions and prerequisites."],
];

const oracleResults = [
    { label: "Frozen-proposal hindsight", count: 1, bar: "bg-[#9eafff]" },
    { label: "Full-menu hindsight", count: 10, bar: "bg-[#9eafff]" },
    { label: "Public proposer + B4 replay", count: 8, bar: "bg-accent" },
];
const shiftedCases = 128;
const replayScaleMax = 12;

function ResearchFigures() {
    return (
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
                <figure aria-labelledby="research-path-title" className="h-full rounded-2xl border border-line bg-card p-5 sm:p-7">
                    <h4 id="research-path-title" className="display text-2xl text-ink sm:text-3xl">How the agent decides</h4>
                    <ol className="mt-5">
                        {decisionPath.map(([Icon, label, detail], index) => (
                            <li key={label} className="relative flex gap-4 pb-4 last:pb-0">
                                {index < decisionPath.length - 1 && (
                                    <span aria-hidden="true" className="absolute bottom-0 left-[17px] top-9 w-px bg-line-strong" />
                                )}
                                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-line bg-accent-dim text-accent">
                                    <Icon size={16} aria-hidden="true" />
                                </span>
                                <div>
                                    <p className="text-base font-semibold text-ink">{label}</p>
                                    <p className="mt-1 text-base leading-relaxed text-ink/80">{detail}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                    <figcaption className="mt-5 flex gap-3 rounded-xl border border-dashed border-line-strong bg-elev p-4 text-base leading-relaxed text-ink/80">
                        <LockKeyhole size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
                        <span><strong className="text-ink">Private evaluation.</strong> A separate evaluator uses hidden task state to score outcomes.</span>
                    </figcaption>
                </figure>
            </Reveal>
            <Reveal className="h-full">
                <figure aria-labelledby="research-replay-title" className="flex h-full flex-col rounded-2xl border border-line bg-card p-5 sm:p-7">
                    <h4 id="research-replay-title" className="display text-2xl text-ink sm:text-3xl">What replay uncovered</h4>
                    <p className="mt-2 text-base text-ink/80">Supported completions across {shiftedCases} shifted cases</p>
                    <dl className="mt-6 grid flex-1 content-center gap-5">
                        {oracleResults.map(({ label, count, bar }) => (
                            <div key={label} className="rounded-xl border border-line bg-elev p-4">
                                <div className="flex items-baseline justify-between gap-3">
                                    <dt className="text-base text-ink">{label}</dt>
                                    <dd className="shrink-0 font-mono text-sm text-muted">
                                        <strong className="text-lg text-ink">{count}</strong> / {shiftedCases}
                                    </dd>
                                </div>
                                <div aria-hidden="true" className="mt-3 h-2 rounded-full bg-line-strong">
                                    <div className={`h-full rounded-full ${bar}`} style={{ width: `${(count / replayScaleMax) * 100}%` }} />
                                </div>
                            </div>
                        ))}
                    </dl>
                    <p className="mb-5 mt-3 text-sm text-ink/75">Bar scale: 0–{replayScaleMax} completions</p>
                    <figcaption className="border-t border-line pt-4 text-base leading-relaxed text-ink/80">
                        Hindsight had access to evaluator information. The scripted proposer and B4 used public evidence and were replayed on the same cases.
                    </figcaption>
                </figure>
            </Reveal>
        </div>
    );
}

export default function Research() {
    return (
        <section id="research" className="scroll-mt-24">
            <SectionIntro title="Research" />
            <div className="mx-auto max-w-7xl px-6 pb-8 pt-8 sm:pt-12">
                <Reveal className="max-w-4xl">
                    <p className="font-mono text-sm leading-relaxed text-ink/75">Independent AI/ML Research · Nov–Dec 2026</p>
                    <h3 className="display mt-4 text-3xl text-ink sm:text-4xl">
                        SelectiveAgent
                    </h3>
                    <p className="mt-3 max-w-[44ch] text-lg font-medium leading-snug text-accent sm:text-2xl">
                        Investigating autonomous agent reliability under evidence shift
                    </p>
                    <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-ink/85 sm:text-lg">
                        This AI-assisted study tests when a tool-using model should act, clarify or abstain when evidence is incomplete or conflicting. Using two synthetic environments, it examines whether failures come from the proposed action or the decision to use it.
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-3">
                        {links.map(([label, href, Icon], index) => (
                            <li key={href}>
                                <a href={href} target="_blank" rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-base transition-colors ${index === 0 ? "border-accent bg-accent font-semibold text-bg hover:bg-ink" : "border-line-strong text-ink hover:border-accent hover:text-accent"}`}>
                                    <Icon size={17} aria-hidden="true" className="shrink-0" />
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>
                <Reveal className="mt-8">
                    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {metrics.map(([value, label]) => (
                            <div key={label} className="flex flex-col rounded-xl border border-line bg-card p-4 sm:p-6">
                                <dt className="order-2 mt-2 text-base text-ink/80">{label}</dt>
                                <dd className="display text-3xl text-accent sm:text-5xl">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
                <ResearchFigures />
            </div>
        </section>
    );
}
