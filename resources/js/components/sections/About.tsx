import {
    BookOpen,
    ShieldCheck,
    Layers,
    Camera,
} from 'lucide-react';

import {
    introduction,
    timeline,
} from "@/data/about";

const principles = [
    {
        icon: BookOpen,
        title: 'Understand before building',
    },
    {
        icon: ShieldCheck,
        title: 'Secure it from the first line',
    },
    {
        icon: Layers,
        title: 'Add complexity only when earned',
    },
];

function AboutPhoto() {
    return (
        <div className="flex aspect-4/3 flex-col items-center justify-center gap-4 rounded-2xl border border-border bg-surface text-muted">
            <Camera
                size={48}
                strokeWidth={1.25}
                aria-hidden="true"
            />
            <div className="text-center text-sm">
                <p>Your candid photo</p>
                <p>4:3</p>
            </div>
        </div>
    );
}

function Timeline() {
    return (
        <ol className="mt-8 border-t border-border">
            {timeline.map((item) => (
                <li
                    key={item.period}
                    className="grid grid-cols-[80px_minmax(0,1fr)] items-start gap-4 border-b border-border py-4">
                    <span className="font-mono text-xs font-medium text-accent">
                        {item.period}
                    </span>
                    <p className="text-sm font-medium">
                        {item.milestone}
                    </p>
                </li>
            ))}
        </ol>
    );
}

function Principles() {
    return (
        <div className="mt-16 grid gap-8 border-t border-border pt-8 md:grid-cols-3">
            {principles.map((principle) => {
                const Icon = principle.icon;
                return (
                    <div
                        key={principle.title}
                        className="flex items-start gap-4">
                        <Icon
                            size={24}
                            strokeWidth={1.5}
                            className="shrink-0 text-accent"
                            aria-hidden="true"
                        />
                        <h3 className="font-heading text-lg font-semibold">
                            {principle.title}
                        </h3>
                    </div>
                );
            })}
        </div>
    );
}

export default function About() {
    return (
        <section
            id="about"
            className="scroll-mt-24 py-18 min-[1000px]:py-28">
            <div className="site-container">
                <div className="grid items-start gap-10 min-[1000px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min{1000px]:gap-16">
                    <AboutPhoto />
                    <div className="min-w-0">
                        <h2 className="text-[34px] leading-tight font-bold min-[1000px]:text-[52px]">
                            Still learning
                            <br />
                            Already building
                        </h2>
                        <div className="mt-6 space-y-4 text-muted">
                            {introduction.map((paragraph) => (
                                <p
                                    key={paragraph}>
                                    {paragraph}
                                </p>
                            ))}
                        </div>
                        <Timeline />
                    </div>
                </div>
                <Principles />
            </div>
        </section>
    );
}