interface PlaceholderLinesProps {
    widths: number[];
    color?: string;
}

export default function PlaceholderLines({
    widths,
    color,
}: PlaceholderLinesProps) {
    return (
        <div
            className="space-y-1.5"
            aria-hidden="true">
            {widths.map((width, index) => (

                <div
                    key={index}
                    className="mockup-placeholder-line"
                    style={{ width: `${width}%`, backgroundColor: color, }}
                />
            ))}
        </div>
    );
}