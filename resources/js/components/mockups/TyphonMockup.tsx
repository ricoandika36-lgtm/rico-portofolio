import ProjectMockup from "./ProjectMockup";
import PlaceholderLines from "./PlaceholderLines";

function Playground() {
    return (
        <div className="space-y-3">
            <div className="mockup-box flex items-center justify-between gap-3">
                <span className="text-sm text-[#8o8085]">
                    Type a prompt...
                </span>
                <span className="rounded-[7px] bg-[#526b49] px-3.5 py-0.5 text-xs text-white">
                    Run
                </span>
            </div>
            <div className="mockup-box min-h-37.5">
                <PlaceholderLines widths={[88, 94, 70, 82, 40]} />
            </div>
        </div>
    );
}

const trainingItems = [
    'Dataset',
    'Base model',
    'Evaluation',
];

function FineTuning() {
    return (
        <div className="space-y-3">
            {trainingItems.map((item) => (
                <div
                    key={item}
                    className="mockup-box flex items-center justify-between gap-3">
                    <span className="font-semibold">
                        {item}
                    </span>
                    <span className="text-right text-xs text-[#8a8085]">
                        Not defined yet
                    </span>
                </div>
            ))}

            <div className="mockup-box flex min-h-37.5 flex-col justify-center">
                <PlaceholderLines widths={[30, 55, 72]} />
            </div>
        </div>
    );
}

function Api() {
    return (
        <div className="space-y-3">
            <div className="min-h-37.5 rounded-[10px] bg-[#1e2b23] p-4">
                <PlaceholderLines widths={[35, 70, 55, 62, 25]}
                    color="#7e4e3d" />
            </div>
            <div className="mocukp-box flex items-center justify-between gap-3">
                <span className="font-semibold">
                    API
                </span>
                <span className="text-xs text-[#8a8085]">
                    Not defined yet
                </span>
            </div>
        </div>
    );
}

export default function TyphonMockup() {
    return (
        <ProjectMockup
            name="Typhon"
            slug="Typhon"
            colors={{
                primary: '#c5d3b9',
                text: '#24362b',
                active: 'rgba(36,54,43,.13)',
                button: '#526b49',
            }}
            menu={[
                'Playground',
                'Fine-tuning',
                'API',
            ]}
            tabs={[
                {
                    label: 'Playground',
                    title: 'Playground',
                    badge: 'Placeholder screen',
                    menu: 'Playground',
                    content: <Playground />,
                },
                {
                    label: 'Fine-tuning',
                    title: 'Fine-tuning',
                    badge: 'Placeholder screen',
                    menu: 'Fine-tuning',
                    content: <FineTuning />,
                },
                {
                    label: 'API',
                    title: 'API',
                    badge: 'Placeholder screen',
                    menu: 'API',
                    content: <Api />,
                },
            ]}
            phoneTitle="Playground"
            phoneAction="Run"
            phoneContent={
                <div className="m-3.5 flex min-h-0 flex-1 flex-col gap-3">
                    <div className="ml-[25%] rounded-[10px] bg-[#c5d3b9] p-3">
                        <PlaceholderLines widths={[70]} color="#94a689" />
                    </div>
                    <div className="mockup-box mr-[15%]">
                        <PlaceholderLines widths={[90, 75, 85, 40]} />
                    </div>
                </div>
            }
        />
    );
}