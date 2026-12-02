import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionIntro from "./SectionIntro";

const repository = "https://github.com/ubhranipreetish/SelectiveAgent-Research";
const website = "https://ubhranipreetish.github.io/SelectiveAgent-Research/";

const links = [
    ["Read Research Report (PDF)", `${website}report/paper/integrated-report.pdf`],
    ["Research Website", website],
    ["HTML Research Report", `${website}research-report.html`],
    ["GitHub Repository", repository],
    ["Latest Research Release", `${repository}/releases/tag/v1.4-latex-report`],
];

const metrics = [
    ["448", "sealed evaluation cases"],
    ["224", "sealed scenario families"],
    ["128", "shifted cases in oracle replay"],
    ["64", "inference-time repair pilot cases"],
];

const figures = [
    ["architecture", "Figure 1. Public decision path and separate private evaluator. Repair is enabled in Phase III."],
    ["oracle", "Figure 4. Supported completions across 128 shifted cases. Blue shows hindsight references. Teal shows retrospective replay with a public proposer and B4."],
];

export default function Research() {
    return (
        <section id="research" className="scroll-mt-24">
            <SectionIntro title="Research" />
            <div className="mx-auto max-w-7xl px-6 pb-16 pt-6 sm:pt-10">
                <Reveal>
                    <p className="mono-label">Independent AI/ML Research · November–December 2026</p>
                    <h3 className="display mt-4 max-w-4xl text-3xl text-ink sm:text-5xl">
                        SelectiveAgent: Investigating Autonomous Agent Reliability Under Evidence Shift
                    </h3>
                    <p className="font-serif-accent mt-4 text-xl text-accent sm:text-2xl">
                        An Empirical Study of Selective Decision-Making, Action Generation and Inference-Time Repair
                    </p>
                    <p className="mt-6 max-w-3xl leading-relaxed text-muted">
                        When evidence is incomplete, conflicting or stale, a tool-using agent must decide whether to act, clarify, abstain or repair its proposed action. SelectiveAgent uses controlled experiments in two synthetic environments to separate task solvability, action generation and decision selection.
                    </p>
                    <p className="mt-4 max-w-3xl leading-relaxed text-muted">
                        Oracle replay isolates where better proposed actions could help. The matched repair pilot examines how retries affect reliability and cost. The release includes an eight-page LaTeX report, eight vector figures, experimental datasets, anonymized paired results and 68 passing portable tests.
                    </p>
                    <ul className="mt-7 flex flex-wrap gap-3">
                        {links.map(([label, href], index) => (
                            <li key={href}>
                                <a href={href} target="_blank" rel="noopener noreferrer"
                                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm transition-colors ${index === 0 ? "border-accent bg-accent font-semibold text-bg hover:bg-ink" : "border-line-strong text-ink hover:border-accent hover:text-accent"}`}>
                                    {label} <ArrowUpRight size={15} aria-hidden="true" />
                                </a>
                            </li>
                        ))}
                    </ul>
                </Reveal>
                <Reveal className="mt-8">
                    <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
                        {metrics.map(([value, label]) => (
                            <div key={label} className="flex flex-col rounded-xl border border-line bg-card p-4 sm:p-6">
                                <dt className="order-2 mt-2 text-sm text-muted">{label}</dt>
                                <dd className="display text-3xl text-accent sm:text-5xl">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </Reveal>
                <div className="mt-8 grid gap-4 md:grid-cols-2">
                    {figures.map(([name, caption]) => (
                        <Reveal key={name} className="h-full">
                            <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-card">
                                <a href={`/images/research/selectiveagent-${name}.svg`} target="_blank" rel="noopener noreferrer"
                                    aria-label={`Open full-size research figure. ${caption}`}
                                    className="relative block aspect-[2/1] bg-[#f5f5ef]">
                                    <Image src={`/images/research/selectiveagent-${name}.svg`} alt={caption} fill
                                        sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" unoptimized />
                                </a>
                                <figcaption className="p-4 text-sm leading-relaxed text-muted">{caption}</figcaption>
                            </figure>
                        </Reveal>
                    ))}
                </div>
                <Reveal className="mt-7 max-w-3xl space-y-3 text-sm leading-relaxed text-muted">
                    <p><strong className="text-ink">Research areas</strong> · Trustworthy AI, autonomous agents, large language models, inference-time optimization and experimental ML</p>
                    <p><strong className="text-ink">Tools</strong> · Python, Qwen3-4B and LaTeX</p>
                    <p>Preetish Ubhrani directed the study. AI assisted implementation, documentation and artifact review. The evaluation uses synthetic tasks and one local model. The repair pilot is descriptive, and full replay and private oracle verification require restricted artifacts.</p>
                </Reveal>
            </div>
        </section>
    );
}
