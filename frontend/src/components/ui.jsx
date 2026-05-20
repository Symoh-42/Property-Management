// Shared UI primitives for OhmSpace PMS

export function PageHeader({ section, title, description }) {
    return (
        <div className="mb-8">
            <div className="text-[11px] font-mono text-[#00d4aa] tracking-widest uppercase mb-1">{section}</div>
            <h1 className="text-2xl font-bold text-white mb-2">{title}</h1>
            <p className="text-[#5a7898] text-sm leading-relaxed max-w-2xl">{description}</p>
        </div>
    );
}

export function FieldTable({ fields }) {
    return (
        <div className="overflow-x-auto rounded-xl border border-[#1a2540]">
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-[#0a0f1e] border-b border-[#1a2540]">
                        <th className="text-left px-4 py-3 text-[#4a6080] font-medium text-[11px] uppercase tracking-wider">Field</th>
                        <th className="text-left px-4 py-3 text-[#4a6080] font-medium text-[11px] uppercase tracking-wider">Description</th>
                        <th className="text-left px-4 py-3 text-[#4a6080] font-medium text-[11px] uppercase tracking-wider">Type / Format</th>
                        <th className="text-left px-4 py-3 text-[#4a6080] font-medium text-[11px] uppercase tracking-wider">Req.</th>
                    </tr>
                </thead>
                <tbody>
                    {fields.map((f, i) => (
                        <tr key={i} className={`border-b border-[#1a2540]/60 hover:bg-[#0d1525] transition-colors ${i % 2 === 0 ? "" : "bg-[#080d1a]/40"}`}>
                            <td className="px-4 py-3 font-mono text-[#00d4aa] text-[12px]">{f.field}</td>
                            <td className="px-4 py-3 text-[#8aabb0] text-[13px]">{f.description}</td>
                            <td className="px-4 py-3">
                                <span className="font-mono text-[11px] bg-[#1a2540] text-[#7a9abb] px-2 py-0.5 rounded">
                                    {f.type}
                                </span>
                            </td>
                            <td className="px-4 py-3">
                                {f.req === "Y"
                                    ? <span className="text-[11px] font-bold text-[#00d4aa]">Y</span>
                                    : <span className="text-[11px] text-[#3a5070]">N</span>}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function SectionCard({ title, children }) {
    return (
        <div className="mb-8">
            <h2 className="text-base font-semibold text-white mb-4 flex items-center gap-2">
                <span className="w-1 h-4 rounded bg-gradient-to-b from-[#00d4aa] to-[#0099ff] inline-block" />
                {title}
            </h2>
            {children}
        </div>
    );
}

export function InfoCard({ label, value, accent }) {
    return (
        <div className={`rounded-xl border p-4 ${accent
            ? "border-[#00d4aa]/30 bg-[#00d4aa]/5"
            : "border-[#1a2540] bg-[#080d1a]"
            }`}>
            <div className="text-[11px] text-[#4a6080] uppercase tracking-wider mb-1">{label}</div>
            <div className="text-white text-sm font-medium">{value}</div>
        </div>
    );
}

export function Badge({ children, variant = "default" }) {
    const variants = {
        default: "bg-[#1a2540] text-[#7a9abb]",
        green: "bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/20",
        blue: "bg-[#0099ff]/10 text-[#0099ff] border border-[#0099ff]/20",
        yellow: "bg-[#f59e0b]/10 text-[#f59e0b] border border-[#f59e0b]/20",
        red: "bg-[#ef4444]/10 text-[#ef4444] border border-[#ef4444]/20",
    };
    return (
        <span className={`inline-block font-mono text-[10px] px-2 py-0.5 rounded ${variants[variant]}`}>
            {children}
        </span>
    );
}

export function PageWrapper({ children }) {
    return (
        <div className="p-6 lg:p-8 max-w-6xl mx-auto">
            {children}
        </div>
    );
}
