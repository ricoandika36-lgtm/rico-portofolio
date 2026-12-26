const facts = [
    {
        label: 'Focus',
        value: 'Backend and AI',
    },
    {
        label: 'Studying',
        value: 'Bachelor in Informatics',
    },
    {
        label: 'Building',
        value: 'Resima',
    },
    {
        label: 'Aiming for',
        value: 'International tech career',
    },
];

export default function FactRow() {
    return (
        <section className="site-container">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-y border-border py-6 min-[1000px]:grid-cols-4">
                {facts.map((fact) => (
                    <div key={fact.label}>
                        <dt className="text-xs text-muted">
                            {fact.label}
                        </dt>

                        <dd className="mt-1 text-sm font-semibold">
                            {fact.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}