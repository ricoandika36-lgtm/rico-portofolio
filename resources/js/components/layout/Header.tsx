import { useEffect, useState } from "react";
import { Moon, Sun, Menu, X } from 'lucide-react';
import LanguageSwitcher from "../ui/LanguageSwitcher";
import { useTranslation } from "react-i18next";

const navigation = [
    { label: 'navigation.projects', href: '#projects' },
    { label: 'navigation.expertise', href: '#expertise' },
    { label: 'navigation.about', href: '#about' },
    { label: 'navigation.contact', href: '#contact' },
];

export default function Header() {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');
    const [menuOpen, setMenuOpen] = useState(false);
    const { t } = useTranslation();

    useEffect(() => {
        const savedTheme =
            localStorage.getItem('portofolio-theme') === 'dark'
                ? 'dark'
                : 'light';
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
    }, []);

    function themeToggle() {
        const nextTheme = theme === 'light' ? 'dark' : 'light';

        setTheme(nextTheme);
        document.documentElement.dataset.theme = nextTheme;
        localStorage.setItem('portofolio-theme', nextTheme);
    }

    return (
        <header className="border-b border-border">
            <div className="site-container flex min-h-18 items-center justify-between">

                <a href="#home" className="font-heading text-lg font-bold">
                    Rico Andika{' '}
                    <span className="font-mono text-accent">{'/>'}</span>
                </a>

                <nav
                    aria-label="Main navigation"
                    className="hidden items-center gap-8 min-[1000px]:flex"
                >
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            className="text-sm text-muted transition-colors hover:text-accent"
                        >
                            {t(item.label)}
                        </a>
                    ))}
                </nav>

                <div className="flex items-center gap-2">
                    <LanguageSwitcher />
                    <button
                        type="button"
                        onClick={themeToggle}
                        aria-label="Toggle dark mode"
                        aria-pressed={theme === 'dark'}
                        className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border transition-colors hover:bg-soft"
                    >
                        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                    </button>

                    <button
                        type="button"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation menu"
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border min-[1000px]:hidden"
                    >
                        {menuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {menuOpen && (
                <nav
                    id="mobile-navigation"
                    aria-label="Mobile navigation"
                    className="site-container flex flex-col gap-2 border-t border-border py-4 min-[1000px]:hidden"
                >
                    {navigation.map((item) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={() => setMenuOpen(false)}
                            className="rounded-lg px-3 py-3 text-sm text-muted hover:bg-soft"
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            )}
        </header>
    );
}