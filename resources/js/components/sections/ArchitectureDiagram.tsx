interface ArchitectureDiagramProps {
    projectId: string;
}

interface NodeProps {
    name: string;
    description: string;
    main?: boolean;
    dashed?: boolean;
}

function Node({
    name,
    description,
    main = false,
    dashed = false,
}: NodeProps) {
    return (
        <div
            className="architecture-node"
            data-main={main}
            data-dashed={dashed}
        >
            <span className="architecture-node-name">
                {name}
            </span>
            <span className="architecture-node-description">
                {description}
            </span>
        </div>
    );
}

function Connector() {
    return (
        <span
            className="architecture-connector"
            aria-hidden="true"
        />
    );
}

export default function ArchitectureDiagram({
    projectId,
}: ArchitectureDiagramProps) {
    if (projectId === 'resima') {
        return (
            <section
                className="architecture-panel architecture-resima"
                aria-label="High-level hybrid distributed architecture"
            >
                <div className="architecture-heading">
                    <div className="architecture-heading-row">
                        <h3>High-level distributed architecture</h3>

                        <span className="architecture-label conceptual">
                            Conceptual
                        </span>
                    </div>
                    <p>A summary of the intended design, not a deployment blueprint</p>
                </div>

                <div className="architecture-flow">
                    <Node
                        name="Web Client"
                        description="React &middot; TypeScript"
                    />
                    <Connector />
                    <Node
                        name="API & Access Control"
                        description="Identity &middot; Tenant &middot; RBAC"
                    />
                    <Connector />
                    <Node
                        name="Core Business Platform"
                        description="Bounded contexts"
                        main />

                    <div className="architecture-branch">
                        <span
                            className="architecture-spine"
                            aria-hidden="true"
                        />

                        <Node
                            name="PostgreSQL"
                            description="Tenant-scope business data"
                        />

                        <Node
                            name="Event Messaging"
                            description="RabbitMQ &middot; asynchronous"
                            dashed />

                        <Node
                            name="AI & Intelligence"
                            description="Independent, permitted data only"
                        />
                    </div>
                </div>

                <div className="architecture-legend">
                    <span><i aria-hidden="true" />Request and data</span>
                    <span><i className="dashed" aria-hidden="true" />Asynchronous events</span>
                </div>
            </section>
        );
    }

    if (projectId === 'mindcare') {
        return (
            <section
                className="architecture-panel architecture-mindcare"
                aria-label="Proposed architecture"
            >
                <div className="architecture-heading">
                    <div className="architecture-heading-row">
                        <h3>Proposed architecture</h3>
                        <span className="architecture-label">To be verified</span>
                    </div>
                    <p>Based on the first version's proposal, not yet checked againts the source code</p>
                </div>

                <div className="architecture-flow">
                    <Node
                        name="Web Client"
                        description="Journal, mood, self-assessment, chat" />
                    <Connector />
                    <Node
                        name="Backend API"
                        description="Application logic and data access"
                        main />
                    <div className="architecture-branch">
                        <span className="architecture-spine" aria-hidden="true" />
                        <Node
                            name="AI Services"
                            description="OpenAI &middot; RAG &middot; IndoBERT" />
                        <Node
                            name="PostgreSQL"
                            description="Application data" />
                    </div>
                </div>
            </section>
        );
    }

    if (projectId === 'typhon') {
        return (
            <section
                className="architecture-panel architecture-typhon"
                aria-label="Planned model development pipeline">
                <div className="architecture-heading">
                    <div className="architecture-heading-row">
                        <h3>Planned model development pipeline</h3>
                        <span className="architecture-label">
                            Planned &middot; Not started
                        </span>
                    </div>
                    <p>An initial plan. Tools and stages may change after research</p>
                </div>

                <div className="architecture-flow">
                    <div className="architecture-merge">
                        <Node
                            name="Base Model"
                            description="Open-weight LLM" />
                        <Node
                            name="Dataset"
                            description="Training data" />
                        <span className="architecture-spine" aria-hidden="true" />
                    </div>
                    <Node
                        name="Fine-tuning"
                        description="Parameter-efficient (PEFT)"
                        main />
                    <Connector />
                    <Node
                        name="Inference & API Serving"
                        description="vLLM &middot; FastAPI" />
                </div>
            </section>
        );
    }

    return null;
}