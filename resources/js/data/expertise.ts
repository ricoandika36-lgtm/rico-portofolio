export type ExpertiseStatus =
    | 'Learning'
    | 'Resima stack'
    | 'Planned';

export interface ExpertiseArea {
    name: string;
    description: string;
    status: ExpertiseStatus;
}

export const expertise:
    ExpertiseArea[] = [
        {
            name: 'Software engineering',
            description: 'Design, review, testing practice',
            status: 'Learning',
        },
        {
            name: 'Backend',
            description: 'Python, FastAPI, API design',
            status: 'Resima stack',
        },
        {
            name: 'AI & machine learning',
            description: 'ML foundations, AI inside products',
            status: 'Learning',
        },
        {
            name: 'Databases',
            description: 'PostgreSQL, multi-tenant modelling',
            status: 'Resima stack',
        },
        {
            name: 'System design',
            description: 'Modular architecture, events',
            status: 'Learning',
        },
        {
            name: 'Cloud & DevOps',
            description: 'Deployment, CI/CD',
            status: 'Planned',
        },
        {
            name: 'Security',
            description: 'Access control, tenant isolation',
            status: 'Learning',
        },
    ];