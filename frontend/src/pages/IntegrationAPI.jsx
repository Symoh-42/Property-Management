import { PageWrapper, PageHeader, SectionCard } from "../components/UI";

const integrations = [
    { name: "M-Pesa Daraja API", purpose: "STK Push, C2B callbacks, B2C refunds, transaction status query", color: "#00d4aa", category: "Payments" },
    { name: "Kenya Banks API", purpose: "EFT/RTGS reconciliation via bank statement imports or open banking", color: "#0099ff", category: "Payments" },
    { name: "Safaricom SMS API", purpose: "Bulk and transactional SMS via Safaricom Business API", color: "#10b981", category: "Messaging" },
    { name: "Airtel Business SMS", purpose: "Redundant SMS gateway for Airtel subscribers", color: "#f59e0b", category: "Messaging" },
    { name: "Africa's Talking", purpose: "Aggregated SMS gateway with delivery reporting", color: "#8b5cf6", category: "Messaging" },
    { name: "SendGrid / Mailgun", purpose: "Transactional email delivery with open/click tracking", color: "#ec4899", category: "Email" },
    { name: "KRA eTIMS", purpose: "Electronic invoicing compliance for VAT-registered entities", color: "#ef4444", category: "Compliance" },
    { name: "Google Maps API", purpose: "Property geolocation and mapping in admin UI", color: "#06b6d4", category: "Utilities" },
    { name: "REST API (Internal)", purpose: "OpenAPI 3.0 documented API for mobile app and third-party integration", color: "#5a7898", category: "Platform" },
    { name: "Webhook Support", purpose: "Outbound webhooks for payment events to landlord systems", color: "#f59e0b", category: "Platform" },
];

const categories = ["Payments", "Messaging", "Email", "Compliance", "Utilities", "Platform"];
const categoryColors = {
    Payments: "#00d4aa", Messaging: "#0099ff", Email: "#ec4899",
    Compliance: "#ef4444", Utilities: "#06b6d4", Platform: "#8b5cf6",
};

export default function IntegrationAPI() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 12 · Integration & API Layer"
                title="Integration & API Layer"
                description="OhmSpace PMS integrates with Kenya's key financial, messaging, and compliance systems through well-defined adapter interfaces."
            />

            <SectionCard title="Integration Categories">
                <div className="flex flex-wrap gap-2 mb-4">
                    {categories.map(c => (
                        <span key={c} className="font-mono text-[11px] px-3 py-1.5 rounded border"
                            style={{ color: categoryColors[c], backgroundColor: categoryColors[c] + "10", borderColor: categoryColors[c] + "30" }}>
                            {c}
                        </span>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Integration Registry">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {integrations.map(i => (
                        <div key={i.name} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 hover:border-[#2a3a50] transition-colors">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: i.color }} />
                                <span className="text-white font-semibold text-[13px]">{i.name}</span>
                                <span className="ml-auto font-mono text-[10px] px-1.5 py-0.5 rounded"
                                    style={{ color: i.color, backgroundColor: i.color + "15", border: `1px solid ${i.color}30` }}>
                                    {i.category}
                                </span>
                            </div>
                            <p className="text-[#5a7898] text-[12px] leading-relaxed">{i.purpose}</p>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="API Layer Specifications">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                        { label: "API Standard", value: "OpenAPI 3.0 (REST)", color: "#00d4aa" },
                        { label: "Authentication", value: "JWT Bearer Token + API Keys", color: "#0099ff" },
                        { label: "Rate Limiting", value: "Per session, brute-force lockout", color: "#f59e0b" },
                        { label: "Webhooks", value: "Outbound payment event hooks", color: "#8b5cf6" },
                        { label: "Mobile App", value: "React Native (iOS & Android)", color: "#10b981" },
                        { label: "Documentation", value: "Auto-generated Swagger UI", color: "#06b6d4" },
                    ].map(item => (
                        <div key={item.label} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="text-[10px] uppercase tracking-wider mb-1" style={{ color: item.color }}>{item.label}</div>
                            <div className="text-white text-[13px] font-medium">{item.value}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
