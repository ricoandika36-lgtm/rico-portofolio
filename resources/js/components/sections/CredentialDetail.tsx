import { ArrowUpRight } from 'lucide-react';
import type { Credential } from '@/data/credentials';

interface CredentialDetailProps {
    credential: Credential;
}

export default function CredentialDetail({
    credential,
}: CredentialDetailProps) {
    const information = [
        { label: 'Issuer', value: credential.issuer },
        { label: 'Issued', value: credential.issuedAt },
        { label: 'Valid until', value: credential.expiresAt },
        { label: 'Credential ID', value: credential.credentialId },
    ].filter((item) => Boolean(item.value));

    return (
        <article
            className={`hero-enter mt-20 grid items-start gap-10 ${credential.imageUrl
                ? 'min-[1000px]:grid-cols-2 min-[1000px]:gap-16'
                : ''
                }`}
        >
            {credential.imageUrl && (
                <div className="flex aspect-4/3 items-center justify-center overflow-hidden rounded-xl border border-border bg-card p-4">
                    <img
                        src={credential.imageUrl}
                        alt={`${credential.name} certificate`}
                        className="h-full w-full object-contain"
                        loading="lazy"
                    />
                </div>
            )}

            <div className="min-w-0">
                <h3 className="font-heading text-3xl leading-tight font-bold min-[1000px]:text-4xl">
                    {credential.name}
                </h3>

                <dl className="mt-8">
                    {information.map((item) => (
                        <div
                            key={item.label}
                            className="grid grid-cols-[120px_minmax(0,1fr)] items-start gap-4 border-b border-border py-4"
                        >
                            <dt className="text-sm text-muted">
                                {item.label}
                            </dt>

                            <dd className="wrap-break-word text-sm font-medium">
                                {item.value}
                            </dd>
                        </div>
                    ))}
                </dl>

                {credential.verificationUrl && (
                    <a
                        href={credential.verificationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-semibold text-background transition-opacity hover:opacity-85"
                    >
                        View credential

                        <ArrowUpRight
                            size={16}
                            aria-hidden="true"
                        />
                    </a>
                )}
            </div>
        </article>
    );
}