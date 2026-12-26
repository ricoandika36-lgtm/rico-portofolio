import { Scan, ScanFace } from "lucide-react";
import ProjectMockup from "./ProjectMockup";

const statistics = [
    { label: 'Present', value: 18 },
    { label: 'On leave', value: 2 },
    { label: 'Low stock', value: 5 },
];

const attendance = [58, 72, 64, 80, 92, 70, 46];

const steps = [
    'Take a live camera photo',
    'Check the store location for SPB/G (100)',
    'Ask the admin to permit exceptions',
];

function Overview() {
    return (
        <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
                {statistics.map((stat) => (
                    <div
                        key={stat.label}
                        className="mockup-box min-w-0"
                    >
                        <p className="text-[11px] text[#76656a]">
                            {stat.label}
                        </p>

                        <p className="font-heading text-[22px] font-bold tabular-nums">
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mockup-box">
                <p className="mb-5 text-[11px] text-[#76656a]">
                    Attendance . This week
                </p>
                <div
                    className="mockup chart"
                    role="img"
                    aria-label="Sample weekly attandence chart"
                >
                    {attendance.map((height, index) => (
                        <div
                            key={index}
                            className="mockup-chart-bar"
                            style={{
                                height: `${height}`,
                                background:
                                    index === 4
                                        ? '#8a2342'
                                        : '#dcc9cb',
                                animationDelay: `${index * 60}ms`,
                            }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

function Attendance() {
    return (
        <div className="space-y-3">
            {steps.map((step, index) => (
                <div
                    key={step}
                    className="mockup-box">
                    {index + 1} . {step}
                </div>
            ))}
        </div>
    );
}

function Assistant() {
    return (
        <div className="space-y-3">
            <div className="ml-[20%] rounded-[10px] bg-[#8a2342] p-4 text-sm text-white">
                Summarize my team's attendance this week
            </div>

            <div className="mockup-box mr-[15%]">
                Answers use only the data this role is allowed to see
            </div>
        </div>
    );
}

export default function ResimaMockup() {
    return (
        <ProjectMockup
            name="Resima"
            slug="resima"
            colors={{
                primary: '#5e1a2e',
                text: '#f4e6e0',
                active: 'rgba(255,255,255,.14)',
                button: '#8a2342'
            }}
            menu={[
                'Dashboard',
                'Employees',
                'Attendance',
                'Stock',
                'Reports',
                'AI assistant'
            ]}
            tabs={[
                {
                    label: 'Overview',
                    title: 'Team overview',
                    badge: 'Sample data',
                    menu: 'Dashboard',
                    content: <Overview />,
                },
                {
                    label: 'Attendance',
                    title: 'Attendance',
                    badge: 'Desain mockup',
                    menu: 'Attendance',
                    content: <Attendance />
                },
                {
                    label: 'AI assistant',
                    title: 'AI assistant',
                    badge: 'Design mockup',
                    menu: 'AI assistant',
                    content: <Assistant />
                },
            ]}
            phoneTitle="Check in"
            phoneAction="Take photo"
            phoneContent={
                <div className="m-3.5 flex flex-1 items-center justify-center rounded-2xl bg-[#e4dad7]">
                    <ScanFace size={92}
                        strokeWidth={1}
                        color="#7a4a57"
                        aria-hidden="true"
                    />
                </div>
            }
        />
    );
}