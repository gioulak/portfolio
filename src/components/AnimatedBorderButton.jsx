export const AnimatedBorderButton = ({children, className = "", onClick}) => {
    return (
        <button
        onClick={onClick}
        className={`relative inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-medium text-foreground rounded-full overflow-hidden group transition-all duration-300 hover:text-primary ${className}`}
        >
            {/** Animated border */}
            <span className="absolute inset-0 rounded-full border border-primary/30 group:hover:border-primary/60 trnasition-colors duration-300" />
            <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
            style={{
                background: "linear-gradient(90deg, transparent, rgba(32,178,166,0.08), transparent)",
            }}
            />
            <span className="relative flex items-center gap-2">{children}</span>
        </button>
    );
};