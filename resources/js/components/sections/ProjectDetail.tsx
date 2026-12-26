import ArchitectureDiagram from "./ArchitectureDiagram";
import type { Project } from "@/data/projects";
import ResimaMockup from "../mockups/ResimaMockup";
import MindcareMockup from "../mockups/MindCareMockup";
import TyphonMockup from "../mockups/TyphonMockup";

interface ProjectDetailProps {
    project: Project;
}

export default function ProjectDetail({
    project,
}: ProjectDetailProps) {
    const { details } = project;

    const information = [
        { label: 'Problem', value: details.problem },
        { label: 'Approach', value: details.approach },
        { label: 'Status', value: details.progress },
    ];

    return (
        <article className="hero-enter mt-20">

            <div className="grid gap-6 min-[1000px]:grid-cols-2">
                <div>
                    <p className="font-mono text-sm font-medium text-accent">
                        {project.name}
                    </p>
                    <h2 className="mt-3 text-4xl leading-tight font-bold min-[1000px]:text-5xl">
                        {details.headline}
                    </h2>
                </div>

                <div>
                    <p className="text-muted">
                        {details.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {details.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-md border border-border bg-card px-3 py-1 font-mono text-xs">
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {project.id === 'resima' && <ResimaMockup />}

            {project.id === 'mindcare' && <MindcareMockup />}

            {project.id === 'typhon' && <TyphonMockup />}

            <div className="mt-16 grid gap-8 md:grid-cols-3">
                {information.map((item) => (
                    <div
                        key={item.label}
                        className="border-t-2 border-foreground pt-4">
                        <h3 className="font-semibold">
                            {item.label}
                        </h3>
                        <p className="mt-3 text-sm text-muted">
                            {item.value}
                        </p>
                    </div>
                ))}
            </div>

            <ArchitectureDiagram projectId={project.id} />
        </article>
    );
}