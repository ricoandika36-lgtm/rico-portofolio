import type { ReactNode } from 'react';
import type { IconType } from 'react-icons';

import { FiMail, FiArrowUpRight } from 'react-icons/fi';
import {
    SiWhatsapp,
    SiGithub,
    SiInstagram,
    SiFacebook,
    SiTiktok,
} from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
import { RiFiverrFill } from 'react-icons/ri';

import { contactPlatforms } from '@/data/contact';
import type {
    ContactPlatform,
    PlatformId,
} from '@/data/contact';

const platformIcons:
    Record<PlatformId, IconType> = {
    email: FiMail,
    whatsapp: SiWhatsapp,
    github: SiGithub,
    linkedin: FaLinkedin,
    fiverr: RiFiverrFill,
    instagram: SiInstagram,
    facebook: SiFacebook,
    tiktok: SiTiktok,
};

interface ContactLinkProps {
    platform: ContactPlatform;
    className?: string;
    children: ReactNode;
}

function ContactLink({
    platform,
    className,
    children,
}: ContactLinkProps) {
    const isEmail = platform.id === 'email';
    const href = platform.value
        ? isEmail
            ? `mailto:${platform.value}`
            : platform.value
        : undefined;

    return (
        <a
            href={href}
            target={href && !isEmail ? '_blank' : undefined}
            rel={!isEmail ?
                'noopener noreferrer' : undefined
            }
            aria-disabled={!href}
            className={`${className ?? ''} cursor-pointer`}
        >
            {children}
        </a>
    );
}

function ProfessionalLink({
    platform,
}: {
    platform: ContactPlatform;
}) {
    const Icon = platformIcons[platform.id];

    return (
        <ContactLink
            platform={platform}
            className="group flex min-h-17 min-w-0 flex-1 items-center gap-3 transition-colors hover:text-accent min-[641px]:min-h-11 min-[641px]:px-4 min-[641px]:first:pl-0 min-[641px]:last:pr-0"
        >
            <Icon
                size={22}
                className="shrink-0"
                aria-hidden="true"
            />
            <div className="flex min-w-0 flex-1 items-center justify-between gap-2 min-[641px]:block min-[641px]:flex-none">
                <p className="font-heading text-lg font-medium">
                    {platform.name}
                </p>
                {platform.username && (
                    <p className="break-all font-mono text-xs text-muted">
                        {platform.username}
                    </p>
                )}
            </div>

            <FiArrowUpRight
                size={16}
                className="shrink-0 text-muted 
                    motion-safe:transition-transform
                    motion-safe:group-hover:translate-x-3.25"
                aria-hidden="true"
            />
        </ContactLink>
    );
}

function SocialLink({
    platform,
}: {
    platform: ContactPlatform;
}) {
    const Icon = platformIcons[platform.id];

    return (
        <ContactLink
            platform={platform}
            className="flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-accent">
            <Icon
                size={16}
                aria-hidden="true" />
            {platform.name}
        </ContactLink>
    );
}

export default function Contact() {
    const platforms = contactPlatforms
        .filter((platform) => platform.visible)
        .sort((a, b) => a.order - b.order);

    const direct = platforms.filter(
        (platform) => platform.level === 'direct',
    );

    const professional = platforms.filter(
        (platform) => platform.level === 'professional',
    );

    const social = platforms.filter(
        (platform) => platform.level === 'social',
    );

    return (
        <section
            id="contact"
            className="expertise-section scroll-mt-24 pt-18 pb-10 min-[1000px]:pt-28 min-[1000px]:pb-24"
        >
            <div className="site-container">
                <h2 className="text-[34px] leading-tight font-bold min-[1000px]:text-[52px]">
                    Let's build something solid.
                </h2>

                <p className="mt-5 text-[17px] leading-relaxed text-muted">
                    Open to internships, collaborations,
                    and freelance opportunities
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3 min-[1000px]:mt-8">
                    {direct.map((platform, index) => {
                        const Icon = platformIcons[platform.id];

                        return (
                            <ContactLink
                                key={platform.id}
                                platform={platform}
                                className={`inline-flex min-h-12.5 items-center justify-center gap-2.5 rounded-lg border px-5 text-[15px] font-semibold transition-colors ${index === 0
                                    ? 'border-accent bg-accent text-background hover:opacity-90'
                                    : 'border-border text-foreground hover:border-accent hover:text-accent'
                                    }`}
                            >
                                <Icon
                                    size={18}
                                    aria-hidden="true"
                                />

                                {platform.id === 'email'
                                    ? 'Send an email'
                                    : platform.name}
                            </ContactLink>
                        );
                    })}
                </div>

                <div
                    className={`mt-14 grid gap-9 min-[641px]:mt-16 min-[641px]:gap-10 min-[1000px]:mt-20 min-[1000px]:gap-16 ${professional.length > 0 &&
                        social.length > 0
                        ? 'min-[1000px]:grid-cols-[2fr_1fr]'
                        : 'grid-cols-1'
                        }`}
                >
                    {professional.length > 0 && (
                        <div>
                            <h3 className="border-b border-border pb-3 text-[13px] text-muted">
                                Professional
                            </h3>

                            <div className="flex flex-col divide-y divide-border min-[641px]:min-h-23 min-[641px]:flex-row min-[641px]:items-center min-[641px]:divide-x min-[641px]:divide-y-0">
                                {professional.map((platform) => (
                                    <ProfessionalLink
                                        key={platform.id}
                                        platform={platform}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {social.length > 0 && (
                        <div>
                            <h3 className="border-b border-border pb-3 text-[13px] text-muted">
                                Social
                            </h3>

                            <div className="flex min-h-17 flex-wrap items-center gap-x-6 min-[641px]:min-h-23">
                                {social.map((platform) => (
                                    <SocialLink
                                        key={platform.id}
                                        platform={platform}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}