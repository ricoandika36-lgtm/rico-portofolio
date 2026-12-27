export default function Footer() {
    return (
        <footer className="expertise-section">
            <div className="site-container">
                <div className="border-t border-border py-6 min-[1000px]:py-8">
                    <p className="text-xs text-muted min-[641px]:text-sm">
                        © {new Date().getFullYear()} Rico Andika
                    </p>
                </div>
            </div>
        </footer>
    );
}