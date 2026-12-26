import { dot } from "node:test/reporters";
import { useState } from "react";
import type { ReactNode } from "react";

interface MockupTab {
    label: string;
    title: string;
    badge: string;
    menu: string;
    content: ReactNode;
}

interface ProjectMockupProps {
    name: string;
    slug: string;
    colors: {
        primary: string;
        text: string;
        active: string;
        button: string;
    };
    menu: string[];
    tabs: MockupTab[];
    phoneTitle: string;
    phoneContent: ReactNode;
    phoneAction: string;
}

export default function ProjectMockup({
    name,
    slug,
    colors,
    menu,
    tabs,
    phoneTitle,
    phoneContent,
    phoneAction,
}: ProjectMockupProps) {
    const [activeTab, setActiveTab] = useState(0);
    const selected = tabs[activeTab];

    return (
        <div className="mt-8">

            <div className="mockup-enter mb-5 flex flex-warp gap-2">
                {tabs.map((tab, index) => (
                    <button
                        key={tab.label}
                        type="button"
                        aria-pressed={activeTab === index}
                        onClick={() => setActiveTab(index)}
                        className={`min-h-11 cursor-pointer rounded-[9px] border border-border px-4.5 text-sm transition-colors ${activeTab === index ? 'bg-foreground text-background' : 'bg-background text-foreground hover:bg-soft'}
                        `}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="mockup-stage mockup-enter bg-soft">
                <div className="mockup-browser">
                    <div className="flex h-9.75 items-center gap-2 bg-[#e9e6e3] px-3.5">
                        {[0, 1, 2].map((dot) => (
                            <span
                                key={dot}
                                className="size-2.25 rounded-full-bg[#bdb7b4]"
                            />
                        ))}

                        <span className="ml-2 text-[11px] text-[#66605f]">
                            {slug} &middot; Design mockup
                        </span>
                    </div>

                    <div className="mockup-app">
                        <aside
                            className="mockup-sidebar"
                            style={{
                                background: colors.primary,
                                color: colors.text,
                            }}
                        >
                            <p className="mb-5 font-heading text-lg font-bold">
                                {name}
                            </p>
                            <div className="flex flex-col gap-1.5">
                                {menu.map((item) => (
                                    <span
                                        key={item}
                                        className="rounded-[7px] px-2.5 py-1.25 text-[13px]"
                                        style={{
                                            background:
                                                selected.menu === item
                                                    ? colors.active
                                                    : 'transparent',
                                        }}
                                    >
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </aside>
                        <div
                            key={activeTab}
                            className="mockup-main"
                        >
                            <div className="mb-4 flex flex-warp items-center gap-3">
                                <h3 className="font-heading text-[19px] font-bold">
                                    {selected.title}
                                </h3>
                                <span className="rounded-[5px] border border-[#d8c6c4] px-2 py-0.5 text-[10px] text-[#6e3a48]">
                                    {selected.badge}
                                </span>
                            </div>
                            {selected.content}
                        </div>
                    </div>
                </div>

                <div className="mockup-phone">
                    <div className="mockup-phone-screen">
                        <div
                            className="px-4.5 pt-7 pb-3.5"
                            style={{
                                background: colors.primary,
                                color: colors.text,
                            }}
                        >
                            <p className="text-[11px] opacity-80">
                                {name}
                            </p>
                            <p className="font-heading text-xl font-bold">
                                {phoneTitle}
                            </p>
                        </div>

                        <div className="flex min-h-0 flex-1 flex-col">
                            {phoneContent}
                        </div>

                        <span
                            className="mx-3.5 mb-4 rounded-[11px] p-2.5 text-center text-[13px] font-semibold text-white"
                            style={{
                                background: colors.button,
                            }}
                        >
                            {phoneAction}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}