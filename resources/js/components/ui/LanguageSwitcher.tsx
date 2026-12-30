import { useEffect, useId, useRef, useState } from 'react';
import { Check, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const languages = [
    { code: 'en', label: 'English' },
    { code: 'id', label: 'Bahasa Indonesia' },
    { code: 'ja', label: '日本語' },
] as const;

type Language = typeof languages[number]['code'];

export default function LanguageSwitcher() {
    const { i18n } = useTranslation();
    const [open, setOpen] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const dropdownId = useId();

    const language = i18n.resolvedLanguage ?? 'en';

    useEffect(() => {
        const savedLanguage = localStorage.getItem(
            'portofolio-language'
        );

        if (
            savedLanguage === 'en' ||
            savedLanguage === 'id' ||
            savedLanguage === 'ja'
        ) {
            void i18n.changeLanguage(savedLanguage);
        }
    }, [i18n]);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    useEffect(() => {
        if (!open) return;

        function handleOutsideClick(event: PointerEvent) {
            if (
                event.target instanceof Node &&
                !dropdownRef.current?.contains(event.target)
            ) {
                setOpen(false);
            }
        }

        document.addEventListener(
            'pointerdown',
            handleOutsideClick
        );

        return () => {
            document.removeEventListener(
                'pointerdown',
                handleOutsideClick
            );
        };
    }, [open]);

    function changeLanguage(code: Language) {
        void i18n.changeLanguage(code);

        localStorage.setItem('portofolio-language', code);

        setOpen(false);
        triggerRef.current?.focus();
    }

    return (
        <div
            ref={dropdownRef}
            className="relative"
            onBlur={(event) => {
                if (
                    !event.currentTarget.contains(
                        event.relatedTarget
                    )
                ) {
                    setOpen(false);
                }
            }}
            onKeyDown={(event) => {
                if (event.key === 'Escape' && open) {
                    setOpen(false);
                    triggerRef.current?.focus();
                }
            }}
        >
            <button
                ref={triggerRef}
                type="button"
                aria-label="Select language"
                aria-expanded={open}
                aria-controls={open ? dropdownId : undefined}
                onClick={() => setOpen(!open)}
                className={`flex size-11 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:bg-soft ${open
                        ? 'border-accent bg-soft text-accent'
                        : 'border-border'
                    }`}
            >
                <Globe size={18} aria-hidden="true" />
            </button>

            {open && (
                <div
                    id={dropdownId}
                    role="group"
                    aria-label="Languages"
                    className="absolute top-full right-0 z-50 mt-2 w-48 rounded-xl border border-border bg-card p-1.5 shadow-lg"
                >
                    {languages.map((item) => {
                        const active = language === item.code;

                        return (
                            <button
                                key={item.code}
                                type="button"
                                lang={item.code}
                                aria-pressed={active}
                                onClick={() => changeLanguage(item.code)}
                                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${active
                                        ? 'bg-soft font-medium text-accent'
                                        : 'text-foreground hover:bg-soft'
                                    }`}
                            >
                                {item.label}

                                {active && (
                                    <Check
                                        size={15}
                                        aria-hidden="true"
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}