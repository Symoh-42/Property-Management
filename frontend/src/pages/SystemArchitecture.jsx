import { PageWrapper, PageHeader, SectionCard } from "../components/UI";

const domains = [
    { domain: "Property Management", responsibilities: "Asset registry, floor/unit configuration, utility linkage", color: "#00d4aa" },
    { domain: "Tenant Management", responsibilities: "Onboarding, KYC, wallet, occupancy lifecycle", color: "#0099ff" },
    { domain: "Billing Engine", responsibilities: "Recurring/one-off charges, statement generation, aging reports", color: "#f59e0b" },
    { domain: "Payment Gateway", responsibilities: "M-Pesa STK Push, bank reconciliation, receipt generation", color: "#10b981" },
    { domain: "Communications Hub", responsibilities: "SMS (Safaricom/Airtel), Email, in-app notifications", color: "#8b5cf6" },
    { domain: "Staff & RBAC", responsibilities: "Roles, permissions, approval workflows, audit trail", color: "#ec4899" },
    { domain: "Audit & Compliance", responsibilities: "Immutable logs, GDPR/DPA compliance, data retention", color: "#ef4444" },
    { domain: "Reporting & BI", responsibilities: "Revenue, occupancy, arrears, and custom dashboards", color: "#06b6d4" },
];

const layers = [
    { label: "Presentation Layer", items: ["Web Admin UI", "Mobile App (React Native)", "Tenant Portal"], color: "#00d4aa" },
    { label: "API Gateway", items: ["OpenAPI 3.0 REST", "Webhook Dispatcher", "Auth Middleware (JWT + 2FA)"], color: "#0099ff" },
    { label: "Application / Domain Layer", items: ["Property Service", "Tenant Service", "Billing Engine", "Payment Processor", "Notification Engine", "RBAC Engine"], color: "#8b5cf6" },
    { label: "Integration Layer", items: ["M-Pesa Daraja Adapter", "Bank EFT Adapter", "SMS Gateway Adapter", "Email Provider Adapter", "KRA eTIMS Adapter"], color: "#f59e0b" },
    { label: "Data Layer", items: ["PostgreSQL (Primary DB)", "Redis (Cache/Sessions)", "S3-Compatible Object Store (Documents)", "Audit Log Store (Append-Only)"], color: "#10b981" },
];

export default function SystemArchitecture() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 2 · System Architecture"
                title="Architecture Overview"
                description="The system is structured as a modular monolith with clear domain boundaries, designed to be extracted into microservices as scale demands."
            />

            <SectionCard title="Architecture Pattern">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-2">
                    {[
                        { label: "Pattern", value: "Modular Monolith", desc: "Clear domain boundaries, extractable to microservices" },
                        { label: "Deployment", value: "Cloud-Native", desc: "Containerised, horizontally scalable infrastructure" },
                        { label: "API Style", value: "REST / OpenAPI 3.0", desc: "Documented API for mobile app & 3rd party integration" },
                    ].map(item => (
                        <div key={item.label} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="text-[10px] text-[#4a6080] uppercase tracking-wider mb-1">{item.label}</div>
                            <div className="text-[#00d4aa] font-semibold text-sm mb-1">{item.value}</div>
                            <div className="text-[#5a7898] text-[11px]">{item.desc}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Core Domain Responsibilities">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {domains.map(d => (
                        <div key={d.domain} className="flex gap-3 rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="w-1 rounded flex-shrink-0 mt-0.5" style={{ backgroundColor: d.color }} />
                            <div>
                                <div className="text-white text-[13px] font-semibold mb-1">{d.domain}</div>
                                <div className="text-[#5a7898] text-[12px]">{d.responsibilities}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Layered Architecture Stack">
                <div className="space-y-3">
                    {layers.map((layer, idx) => (
                        <div key={idx} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="flex items-center gap-2 mb-3">
                                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: layer.color }} />
                                <div className="text-white text-[13px] font-semibold">{layer.label}</div>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {layer.items.map(item => (
                                    <span key={item} className="text-[11px] font-mono px-2.5 py-1 rounded-md border"
                                        style={{ color: layer.color, backgroundColor: layer.color + "10", borderColor: layer.color + "30" }}>
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Non-Functional Requirements">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {[
                        { label: "Scalability", value: "Designed for microservice extraction as load grows" },
                        { label: "Availability", value: "99.9% uptime target with daily DB backups & PITR" },
                        { label: "Security", value: "AES-256 at rest, TLS 1.3 in transit, 2FA enforced" },
                        { label: "Compliance", value: "Kenya Data Protection Act 2019, KRA eTIMS" },
                        { label: "Audit Trail", value: "Immutable append-only logs, 7-year retention" },
                        { label: "Extensibility", value: "OpenAPI + webhooks for 3rd party integration" },
                    ].map(item => (
                        <div key={item.label} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="text-[#00d4aa] text-[11px] font-bold uppercase tracking-wider mb-1">{item.label}</div>
                            <div className="text-[#8aabb0] text-[12px]">{item.value}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
