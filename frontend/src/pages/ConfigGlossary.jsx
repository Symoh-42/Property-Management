import { PageWrapper, PageHeader, SectionCard } from "../components/UI";

const settings = [
    { setting: "Company Profile", desc: "OhmSpace legal name, logo, physical address, KRA PIN, contact details" },
    { setting: "Default Currency", desc: "KES (fixed). USD available for international lease agreements." },
    { setting: "Financial Year Start", desc: "Month the fiscal year begins (default: January)" },
    { setting: "VAT Rate", desc: "Current applicable VAT rate (%) for commercial properties" },
    { setting: "Late Fee Policy", desc: "Global default: amount/%, grace period days, compounding rule" },
    { setting: "Rent Escalation Policy", desc: "Annual rent review: manual | CPI-linked | fixed percentage" },
    { setting: "Document Numbering", desc: "Prefix and sequence format for invoices, receipts, leases" },
    { setting: "Data Retention Policy", desc: "Tenant data retention period post-vacate (min 7 years per DPA)" },
    { setting: "Notification Schedules", desc: "Global SMS/Email trigger timing (days before/after events)" },
    { setting: "Multi-property Mode", desc: "Enable/disable consolidated reporting across properties" },
    { setting: "Maintenance Mode", desc: "System-wide read-only mode with staff notification" },
    { setting: "API Access Keys", desc: "Manage third-party API keys with scope and expiry controls" },
];

export function SystemConfig() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 14 · System Configuration"
                title="System Configuration"
                description="Global system settings configurable by Super Admin. These settings affect all properties and operations across the platform."
            />

            <div className="mb-4 rounded-xl border border-[#ef4444]/20 bg-[#ef4444]/5 p-4 text-[#ef4444] text-[13px]">
                ⚠️ These settings are restricted to <strong>Super Admin</strong> role only. Changes are audit-logged.
            </div>

            <SectionCard title="Configuration Settings">
                <div className="space-y-2">
                    {settings.map(s => (
                        <div key={s.setting} className="flex flex-wrap gap-4 rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 hover:border-[#2a3a50] transition-colors">
                            <div className="font-mono text-[#00d4aa] text-[12px] font-semibold min-w-[200px]">{s.setting}</div>
                            <div className="text-[#8aabb0] text-[12px] flex-1">{s.desc}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}

const glossaryTerms = [
    { term: "Daraja API", def: "Safaricom's developer API for M-Pesa integrations (STK Push, C2B, B2C)." },
    { term: "STK Push", def: "M-Pesa payment prompt initiated to a customer's phone." },
    { term: "C2B", def: "Customer-to-Business M-Pesa payment flow (tenant pays paybill)." },
    { term: "RBAC", def: "Role-Based Access Control — permissions tied to roles, not individuals." },
    { term: "KYC", def: "Know Your Customer — identity verification process for tenants." },
    { term: "KRA PIN", def: "Kenya Revenue Authority Personal Identification Number." },
    { term: "eTIMS", def: "KRA Electronic Tax Invoice Management System." },
    { term: "NOK", def: "Next of Kin — emergency contact for a tenant." },
    { term: "PII", def: "Personally Identifiable Information — protected under Kenya DPA 2019." },
    { term: "PITR", def: "Point-In-Time Recovery — database restoration to any past moment." },
    { term: "TOTP", def: "Time-based One-Time Password — used for 2FA authentication." },
    { term: "JWT", def: "JSON Web Token — stateless authentication token format." },
    { term: "Tenant Wallet", def: "Virtual ledger tracking a tenant's credit/debit balance." },
    { term: "Meter Reading", def: "Captured utility consumption reading used to compute utility bills." },
    { term: "Aging Report", def: "Financial report showing overdue balances bucketed by time overdue." },
    { term: "Grace Period", def: "Days after rent due date before a late penalty is applied." },
];

export function Glossary() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 15 · Glossary"
                title="Glossary"
                description="Definitions for technical and domain-specific terms used throughout the OhmSpace PMS architecture specification."
            />

            <SectionCard title="Terms & Definitions">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {glossaryTerms.map(g => (
                        <div key={g.term} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="font-mono text-[#00d4aa] font-bold text-[13px] mb-1.5">{g.term}</div>
                            <div className="text-[#8aabb0] text-[12px] leading-relaxed">{g.def}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
