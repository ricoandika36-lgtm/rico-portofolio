import ProjectMockup from "./ProjectMockup";
import PlaceholderLines from "./PlaceholderLines";

function MoodCircles({
    phone = false,
}: {
    phone?: boolean;
}) {
    return (
        <div
            className={`flex ${phone
                ? 'justify-center gap-1.5'
                : 'gap-2.5'
                }`}
            aria-hidden="true"
        >
            {Array.from({ length: 5 }, (_, index) => (
                <div
                    key={index}
                    className={`shrink-0 rounded-full border-2 border-[#c9b083] bg-[#f3e9d3] ${phone
                        ? 'size-7.5'
                        : 'size-8.5'}`}
                />
            ))}
        </div>
    );
}

function Journal() {
    return (
        <div className="space-y-3">
            <div className="mockup-box">
                <p className="mb-4 font-semibold">
                    How are you today?
                </p>

                <MoodCircles />
            </div>

            <div className="mockup-box">
                <PlaceholderLines widths={[40, 92, 78, 85, 60]}
                />
            </div>
        </div>
    );
}

function SelfAssessment() {
    return (
        <div className="space-y-3">
            {[70, 55, 64].map((width, index) => (
                <div
                    key={index}
                    className="mockup-box"
                >
                    <PlaceholderLines widths={[width]} />
                    <div
                        className="mt-3 grid grid-cols-4 gap-2.5"
                        aria-hidden="true">
                        {Array.from(
                            { length: 4 }, (_, option) => (
                                <div
                                    key={option}
                                    className="h-5.5 rounded-md border border-[#d9d2cf]"
                                />
                            )
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}

function Chat() {
    return (
        <div className="space-y-3">
            <div className="ml-[25%] rounded-[10px] bg-[#eaddbf] p-4">
                <PlaceholderLines widths={[75, 50]} />
            </div>
            <div className="mockup-box mr-[15%]">
                <PlaceholderLines widths={[90, 80, 45]} />
            </div>
            <div className="mockup-box text-[#8a8085]">
                ...
            </div>
            <p className="text-[11px] text-[#76656a]">
                Not a substitute for professional care
            </p>
        </div>
    );
}

export default function MindcareMockup() {
    return (
        <ProjectMockup
            name="Mindcare"
            slug="mindcare"
            colors={{
                primary: '#eaddbf',
                text: '#47381f',
                active: 'rgba(74,45,20,.13)',
                button: '#7a6238',
            }}
            menu={[
                'Journal',
                'Self-Assessment',
                'AI chat',
            ]}
            tabs={[
                {
                    label: 'Journal',
                    title: 'Journal',
                    badge: 'Placeholder screen',
                    menu: 'Journal',
                    content: <Journal />,
                },
                {
                    label: 'Self-Assessment',
                    title: 'Self-Assessment',
                    badge: 'Placeholder screen',
                    menu: 'Self-Assessment',
                    content: <SelfAssessment />,
                },
                {
                    label: 'AI chat',
                    title: 'AI chat',
                    badge: 'Placeholder screen',
                    menu: 'AI chat',
                    content: <Chat />,
                },
            ]}
            phoneTitle="How are you today?"
            phoneAction="Save"
            phoneContent={
                <div className="m-3.5 flex mih-h-0 flex-1 flex-col gap-3">
                    <MoodCircles />
                    <div className="mockup-box">
                        <PlaceholderLines widths={[60, 90, 75]} />
                    </div>
                    <div className="mockup-box hidden-min-[640px]:block">
                        <PlaceholderLines widths={[50, 82]} />
                    </div>
                </div>
            }
        />
    );
}