import { useState } from "react";
import CardCarousel from "../ui/CardCarousel";
import { projects } from "../../data/projects";
import ProjectDetail from "./ProjectDetail";

export default function Projects() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section id="projects" className="site-container py-18 min-[1000px]:pt-16">
            <div className="mb-8 text-center">
                <h2 className="font-heading text-4xl font-bold">
                    My projects
                </h2>

                <p className="mt-3 text-muted">
                    Pick a card to see project
                </p>
            </div>

            <CardCarousel
                items={projects}
                activeIndex={activeIndex}
                onSelect={setActiveIndex}
            />

            <ProjectDetail
                key={projects[activeIndex].id}
                project={projects[activeIndex]}
            />
        </section>
    );
}