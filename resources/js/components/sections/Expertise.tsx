import { expertise } from "@/data/expertise";
import type { ExpertiseStatus } from '@/data/expertise'

const statusStyles:
    Record<ExpertiseStatus, string> = {
    'Learning': 'bg-soft text-foreground',
    'Resima stack': 'bg-accent text-background',
    'Planned': 'border border-dashed border-border text-muted',
};

const codeExample = `# Illustrative example
# Tenant scope is authorized upstream

async def list_reports(scope):
    return await
report.list_by_tenant(
        scope.tenant_id
    )`;

function CodeExample() {
    return (
        <div className="mt-8 min-[1000px]:mt-20 hidden overflow-hidden rounded-xl border border-border bg-card min-[640px]:block">
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="font-mono text-xs text-muted">
                    tenant_scope.py
                </span>
                <span className="text-xs text-muted">
                    Python
                </span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-[13px] leading-relaxed">
                <code>{codeExample
                    .split(/(\b(?:async|def|return|await)\b)/g)
                    .map((part, index) => (
                        <span
                            key={index}
                            className={/^(async|def|return|await)$/.test(part)
                                ? 'text-accent'
                                : undefined
                            }
                        >
                            {part}
                        </span>
                    ))}
                </code>
            </pre>
        </div>
    );
}

export default function Expertise() {
    return (
        <section
            id="expertise"
            className="expertise-section scroll-mt-24 py-[72] min-[1000px]:py-28"
        >
            <div className="site-container grid gap-12 min-[1000px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[1000px]:gap-16">
                <div>
                    <h2 className="text-[34px] leading-tight font-bold min-[1000px]:text-[52px]">
                        Technical focus
                    </h2>
                    <p className="mt-4 text-muted">
                        What I'm building with, what I'm learning, and what I plan to explore next
                    </p>
                    <CodeExample />
                </div>
                <div className="min-w-0">
                    {expertise.map((area, index) => (
                        <div
                            key={area.name}
                            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border py-5 min-[640px]:grid-cols-[32px_minmax(0,1fr)_auto]"
                        >
                            <span className="hidden font-mono text-xs text-muted min-[640px]:block">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div className="min-w-0">
                                <h3 className="font-sans font-semibold">
                                    {area.name}
                                </h3>
                                <p className="mt-1 text-sm text-muted">
                                    {area.description}
                                </p>
                            </div>
                            <span className={`rounded-md px-2.5 py-1 text-xs whitespace-nowrap ${statusStyles[area.status]}`}
                            >
                                {area.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}