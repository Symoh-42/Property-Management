import { PageWrapper, PageHeader, SectionCard, FieldTable } from "../components/UI";

const auditFields = [
    { field: "log_id", description: "UUID (append-only, never updated)", type: "UUID", req: "Y" },
    { field: "event_type", description: "e.g. TENANT_CREATED, BILL_VOIDED, PAYMENT_REVERSED, ROLE_CHANGED", type: "VARCHAR(50)", req: "Y" },
    { field: "entity_type", description: "TENANT | PROPERTY | BILL | PAYMENT | STAFF | ROLE", type: "ENUM", req: "Y" },
    { field: "entity_id", description: "UUID of the affected record", type: "UUID", req: "Y" },
    { field: "actor_type", description: "STAFF | SYSTEM | API_KEY", type: "ENUM", req: "Y" },
    { field: "actor_id", description: "Staff UUID or system identifier", type: "UUID", req: "Y" },
    { field: "ip_address", description: "IP address of the actor at event time", type: "INET", req: "Y" },
    { field: "user_agent", description: "Browser/client string", type: "TEXT", req: "N" },
    { field: "before_state", description: "JSON snapshot of record before change", type: "JSON", req: "N" },
    { field: "after_state", description: "JSON snapshot of record after change", type: "JSON", req: "N" },
    { field: "description", description: "Human-readable summary of the event", type: "TEXT", req: "Y" },
    { field: "created_at", description: "Immutable event timestamp (UTC)", type: "TIMESTAMP", req: "Y" },
    { field: "checksum", description: "SHA-256 hash of the log row for tamper detection", type: "VARCHAR(64)", req: "Y" },
];

const eventTypes = [
    "TENANT_CREATED", "TENANT_UPDATED", "TENANT_DELETED", "TENANT_VACATED",
    "LEASE_CREATED", "LEASE_AMENDED", "BILL_GENERATED", "BILL_VOIDED",
    "BILL_WAIVED", "PAYMENT_PROCESSED", "PAYMENT_REVERSED", "PAYMENT_DISPUTED",
    "ROLE_CHANGED", "STAFF_CREATED", "STAFF_SUSPENDED", "PROPERTY_DEACTIVATED",
    "DATA_EXPORTED", "BULK_MESSAGE_SENT",
];

const processingStatuses = [
    { status: "PROCESSED", meaning: "Fully verified and applied to tenant wallet/bill", action: "None", color: "#00d4aa" },
    { status: "UNPROCESSED", meaning: "Received (e.g. M-Pesa callback arrived) but not yet verified by staff", action: "Staff review required", color: "#f59e0b" },
    { status: "FAILED", meaning: "Payment attempt failed at gateway level", action: "Investigate gateway error", color: "#ef4444" },
    { status: "REVERSED", meaning: "Payment reversed after admin approval", action: "Wallet/bill adjusted", color: "#0099ff" },
    { status: "DISPUTED", meaning: "Tenant or bank has raised a dispute", action: "Freeze and escalate", color: "#ec4899" },
];

export default function AuditLogs() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 9 · Audit Logs & Compliance"
                title="Audit Logs & Compliance"
                description="Every state-changing event in OhmSpace PMS is written to an immutable audit log. Logs are append-only, cryptographically signed, and retained for a minimum of 7 years in compliance with Kenya's Data Protection Act 2019."
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="rounded-xl border border-[#00d4aa]/20 bg-[#00d4aa]/5 p-4">
                    <div className="text-[#00d4aa] font-bold text-lg mb-1">Append-Only</div>
                    <div className="text-[#8aabb0] text-[12px]">Logs are never updated or deleted</div>
                </div>
                <div className="rounded-xl border border-[#0099ff]/20 bg-[#0099ff]/5 p-4">
                    <div className="text-[#0099ff] font-bold text-lg mb-1">SHA-256 Signed</div>
                    <div className="text-[#8aabb0] text-[12px]">Each row checksummed for tamper detection</div>
                </div>
                <div className="rounded-xl border border-[#f59e0b]/20 bg-[#f59e0b]/5 p-4">
                    <div className="text-[#f59e0b] font-bold text-lg mb-1">7-Year Retention</div>
                    <div className="text-[#8aabb0] text-[12px]">Kenya DPA 2019 & financial record-keeping</div>
                </div>
            </div>

            <SectionCard title="Tracked Event Types">
                <div className="flex flex-wrap gap-2">
                    {eventTypes.map(e => (
                        <span key={e} className="font-mono text-[11px] bg-[#1a2540] text-[#7a9abb] px-2.5 py-1 rounded border border-[#1a2540]">{e}</span>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Audit Log Schema">
                <FieldTable fields={auditFields} />
            </SectionCard>

            <SectionCard title="9.1 Payment Processing Log Status">
                <div className="space-y-2">
                    {processingStatuses.map(s => (
                        <div key={s.status} className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                                <span className="font-mono text-[12px] font-bold" style={{ color: s.color }}>{s.status}</span>
                            </div>
                            <div className="text-[#8aabb0] text-[12px]">{s.meaning}</div>
                            <div className="text-[12px] italic" style={{ color: s.color + "bb" }}>{s.action}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Compliance Framework">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                        { label: "Kenya Data Protection Act 2019", desc: "Purpose limitation, data minimisation, subject access requests, 72-hour breach notification" },
                        { label: "Financial Record-Keeping", desc: "Minimum 7 years retention for all billing and payment records" },
                        { label: "Cryptographic Integrity", desc: "SHA-256 checksum on every audit row prevents retroactive tampering" },
                        { label: "PII Masking", desc: "Tenant PII masked in logs and exports for non-admin roles" },
                    ].map(c => (
                        <div key={c.label} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="text-[#00d4aa] font-semibold text-[13px] mb-1">{c.label}</div>
                            <div className="text-[#5a7898] text-[12px]">{c.desc}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
