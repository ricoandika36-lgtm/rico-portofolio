import { ArrowRight, UserRound } from "lucide-react";

export default function Hero() {
    return (
        <section
            id="home"
            className="site-container py-18 min-[1000px]:pt-12 min-[1000px]:pb-12"
        >
            <div className="grid items-center gap-12 min-[1000px]:grid-cols-[7fr_5fr] min-[1000px]:gap-18">

                <div className="hero-enter">
                    <div className="mb-6 flex items-center gap-3">
                        <span
                            aria-hidden="true"
                            className="h-px w-7 bg-accent"
                        />

                        <p className="text-sm text-muted">
                            Informatics student of Asia Cyber University
                        </p>
                    </div>

                    <h1 className="text-[42px] leading-[1.1] font-bold min-[1000px]:text-[clamp(42px,5vw,68px)]">
                        Rico Andika{' '}
                        <span className="font-mono text-accent">
                            {'/>'}
                        </span>
                    </h1>

                    <p className="mt-5 font-heading text-[21px] leading-snug font-medium min-[1000px]:text-[25px]">
                        Aspiring Software Engineer, AI Specialization
                    </p>

                    <p className="mt-5 max-w-lg text-muted">
                        Building the foundations of scalable, secure and intelligent software, one honest commit at a time
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href="#projects"
                            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85"
                        >
                            View projects
                            <ArrowRight size={17} aria-hidden="true" />
                        </a>

                        <a
                            href="#contact"
                            className="inline-flex min-h-12 items-center justify-center rounded-lg border border-border bg-background px-6 text-sm font-semibold transition-colors hover:bg-soft"
                        >
                            Get in touch
                        </a>
                    </div>
                </div>

                <div className="hero-enter hero-portrait relative mx-auto w-full max-w-110">

                    <div
                        aria-hidden="true"
                        className="absolute -bottom-4 -left-4 h-3/5 w-3/4 rounded-2xl bg-soft"
                    />

                    <div className="relative flex aspect-4/5 flex-col items-center justify-center gap-5 rounded-3xl border border-border bg-surface p-6 text-center text-muted">
                        <UserRound
                            size={72}
                            strokeWidth={1}
                            aria-hidden="true"
                        />

                        <p className="text-sm">
                            Your portrait photo, 4:5
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}