import { useState } from 'react';
import CardCarousel from '../ui/CardCarousel';
import { projects } from '../../data/projects';
import {
    credentials,
    credentialsEnabled,
} from '../../data/credentials';
import ProjectDetail from './ProjectDetail';
import CredentialDetail from './CredentialDetail';

type Category = 'projects' | 'credentials';

export default function Projects() {
    const [category, setCategory] = useState<Category>('projects');

    const [activeIndex, setActiveIndex] = useState(0);

    const [activeCredentialIndex, setActiveCredentialIndex] =
        useState(0);

    const visibleCredentials = credentials
        .filter((credential) => credential.visible)
        .sort((a, b) => a.order - b.order);

    const canShowCredentials =
        credentialsEnabled && visibleCredentials.length > 0;

    const isCredentialView =
        canShowCredentials && category === 'credentials';

    const credentialCards = visibleCredentials.map((credential) => ({
        id: credential.id,
        name: credential.name,
        subtitle: credential.issuer,
        status: credential.type,
        color: '#FFFDF9',
        textColor: '#2A2D34',
    }));

    const credentialIndex =
        activeCredentialIndex < visibleCredentials.length
            ? activeCredentialIndex
            : 0;

    const activeCredential =
        visibleCredentials[credentialIndex];

    return (
        <section
            id="projects"
            className="site-container py-18 min-[1000px]:pt-16"
        >
            <div className="mb-8 text-center">
                <h2 className="font-heading text-4xl font-bold">
                    {isCredentialView
                        ? 'Licenses & certifications'
                        : 'My projects'}
                </h2>

                <p className="mt-3 text-muted">
                    {isCredentialView
                        ? 'Pick a card to see credential'
                        : 'Pick a card to see project'}
                </p>

                {canShowCredentials && (
                    <div
                        className="mt-6 flex flex-wrap justify-center gap-2"
                        role="group"
                        aria-label="Showcase category"
                    >
                        <button
                            type="button"
                            onClick={() => setCategory('projects')}
                            aria-pressed={!isCredentialView}
                            className={`min-h-11 cursor-pointer rounded-lg border px-5 text-sm font-medium transition-colors ${!isCredentialView
                                    ? 'border-accent bg-accent text-background'
                                    : 'border-border hover:bg-soft'
                                }`}
                        >
                            Projects
                        </button>

                        <button
                            type="button"
                            onClick={() => setCategory('credentials')}
                            aria-pressed={isCredentialView}
                            className={`min-h-11 cursor-pointer rounded-lg border px-5 text-sm font-medium transition-colors ${isCredentialView
                                    ? 'border-accent bg-accent text-background'
                                    : 'border-border hover:bg-soft'
                                }`}
                        >
                            Licenses & certifications
                        </button>
                    </div>
                )}
            </div>

            {isCredentialView && activeCredential ? (
                <>
                    <CardCarousel
                        key="credentials"
                        items={credentialCards}
                        activeIndex={credentialIndex}
                        onSelect={setActiveCredentialIndex}
                        variant="credential"
                    />

                    <CredentialDetail
                        key={activeCredential.id}
                        credential={activeCredential}
                    />
                </>
            ) : (
                <>
                    <CardCarousel
                        key="projects"
                        items={projects}
                        activeIndex={activeIndex}
                        onSelect={setActiveIndex}
                    />

                    <ProjectDetail
                        key={projects[activeIndex].id}
                        project={projects[activeIndex]}
                    />
                </>
            )}
        </section>
    );
}