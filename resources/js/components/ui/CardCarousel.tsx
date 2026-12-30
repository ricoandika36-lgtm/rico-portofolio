import { useState, useRef } from "react";
import type { CSSProperties } from "react";
import { Award, ChevronLeft, ChevronRight } from "lucide-react";

interface CardItem {
    id: string;
    name: string;
    subtitle: string;
    status: string;
    color: string;
    textColor: string;
    stack?: string[];
    artwork?: string;
}

interface CardCarouselProps {
    items: CardItem[];
    activeIndex: number;
    onSelect: (index: number) => void;
    variant?: 'project' | 'credential';
}

export default function CardCarousel({
    items,
    activeIndex,
    onSelect,
    variant = 'project',
}: CardCarouselProps) {
    const [showAll, setShowAll] = useState(false);
    const touchStart = useRef(0);

    const total = items.length;

    if (total === 0) {
        return null;
    }

    function previous() {
        onSelect((activeIndex - 1 + total) % total);
    }

    function next() {
        onSelect((activeIndex + 1) % total);
    }

    function getOffset(index: number) {
        let offset = index - activeIndex;

        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        return offset;
    }

    return (
        <div>
            <div
                className="carousel-viewport"
                role="group"
                aria-label="Card carousel"
                onKeyDown={(event) => {
                    if (event.key === 'ArrowLeft') {
                        event.preventDefault();
                        previous();
                    }

                    if (event.key === 'ArrowRight') {
                        event.preventDefault();
                        next();
                    }
                }}
                onTouchStart={(event) => {
                    touchStart.current = event.touches[0].clientX;
                }}
                onTouchEnd={(event) => {
                    const distance =
                        touchStart.current -
                        event.changedTouches[0].clientX;

                    if (distance > 50) next();
                    if (distance < -50) previous();
                }}
            >
                {items.map((item, index) => {
                    const offset = getOffset(index);
                    const selected = offset === 0;
                    const visible = Math.abs(offset) <= 1;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            className="showcase-card"
                            data-card={item.id}
                            data-variant={variant}
                            data-active={selected}
                            data-visible={visible}
                            aria-pressed={selected}
                            aria-hidden={!visible}
                            tabIndex={visible ? 0 : -1}
                            onClick={() => onSelect(index)}
                            style={{
                                '--card-offset': offset,
                                '--card-index': index,
                                '--card-color': item.color,
                                '--card-ink': item.textColor
                            } as CSSProperties}
                        >
                            <span className="card-face">
                                <span className="card-corner card-corner-left">
                                    {item.name.charAt(0)}
                                    <span className="card-diamond" />
                                </span>

                                <span className="card-corner card-corner-right">
                                    {item.name.charAt(0)}
                                    <span className="card-diamond" />
                                </span>

                                {variant === 'credential' ? (
                                    <Award
                                        className="credential-seal"
                                        strokeWidth={1.25}
                                        aria-hidden="true"
                                    />
                                ) : item.artwork ? (
                                    <img
                                        src={item.artwork}
                                        alt=""
                                        draggable={false}
                                        className="card-artwork"
                                    />
                                ) : (
                                    <span
                                        aria-hidden="true"
                                        className="card-artwork card-artwork-fallback"
                                    >
                                        {item.name.charAt(0)}
                                    </span>
                                )}

                                <span className="card-name">
                                    {item.name}
                                </span>

                                <span className="card-subtitle">
                                    {item.subtitle}
                                </span>

                                {item.stack && item.stack.length > 0 && (
                                    <span className="card-stack">
                                        {item.stack.map((tech) => (
                                            <span key={tech} className="card-chip">
                                                {tech}
                                            </span>
                                        ))}
                                    </span>
                                )}

                                <span className="card-status">
                                    {item.status}
                                </span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div className="flex items-center justify-center gap-4">
                <button
                    type="button"
                    onClick={previous}
                    disabled={total < 2}
                    aria-label="Previous card"
                    className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border hover:bg-soft"
                >
                    <ChevronLeft size={18} />
                </button>

                {total <= 5 ? (
                    <div className="flex items-center">
                        {items.map((item, index) => (
                            <button
                                key={item.id}
                                type="button"
                                aria-label={`Select ${item.name}`}
                                aria-pressed={index === activeIndex}
                                onClick={() => onSelect(index)}
                                className="flex size-11 cursor-pointer items-center justify-center"
                            >
                                <span
                                    className={`h-2 rounded-full transition-all ${index === activeIndex
                                        ? 'w-5 bg-accent'
                                        : 'w-2 bg-border'
                                        }`}
                                />
                            </button>
                        ))}
                    </div>
                ) : (
                    <span className="font-mono text-sm text-muted">
                        {activeIndex + 1} / {total}
                    </span>
                )}

                <button
                    type="button"
                    onClick={next}
                    disabled={total < 2}
                    aria-label="Next card"
                    className="flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border hover:bg-soft"
                >
                    <ChevronRight size={18} />
                </button>
            </div>

            {
                total > 5 && (
                    <div className="mt-6 text-center">
                        <button
                            type="button"
                            onClick={() => setShowAll(!showAll)}
                            aria-expanded={showAll}
                            className="min-h-11 cursor-pointer text-sm font-semibold text-accent"
                        >
                            {showAll ? 'Hide all' : 'View all'}
                        </button>
                    </div>
                )
            }

            {
                showAll && total > 5 && (
                    <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
                        {items.map((item, index) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => {
                                    onSelect(index);
                                    setShowAll(false);
                                }}
                                className="cursor-pointer rounded-xl border border-border bg-card p-6"
                            >
                                <h3 className="font-heading font-bold">
                                    {item.name}
                                </h3>
                                <p className="text-sm text-muted">
                                    {item.status}
                                </p>
                            </button>
                        ))}
                    </div>
                )
            }
        </div >
    );
}