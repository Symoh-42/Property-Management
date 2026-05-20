import { PageWrapper, PageHeader, SectionCard, FieldTable } from "../components/UI";

const tenantFields = [
    { field: "tenant_id", description: "UUID primary key", type: "UUID", req: "Y" },
    { field: "tenant_code", description: "Short reference code for SMS/receipts", type: "VARCHAR(20)", req: "Y" },
    { field: "full_name", description: "Legal full name as per ID", type: "VARCHAR(150)", req: "Y" },
    { field: "id_type", description: "NATIONAL_ID | PASSPORT | ALIEN_ID", type: "ENUM", req: "Y" },
    { field: "id_number", description: "National ID / Passport number", type: "VARCHAR(30)", req: "Y" },
    { field: "kra_pin", description: "KRA PIN for commercial tenants", type: "VARCHAR(15)", req: "N" },
    { field: "phone_primary", description: "M-Pesa registered number (07XX / 01XX)", type: "VARCHAR(13)", req: "Y" },
    { field: "phone_secondary", description: "Alternate contact number", type: "VARCHAR(13)", req: "N" },
    { field: "email", description: "Primary email address", type: "EMAIL", req: "N" },
    { field: "date_of_birth", description: "For residential tenants", type: "DATE", req: "N" },
    { field: "gender", description: "MALE | FEMALE | OTHER | PREFER_NOT_TO_SAY", type: "ENUM", req: "N" },
    { field: "occupation / employer", description: "Employment details for credit assessment", type: "VARCHAR(100)", req: "N" },
    { field: "monthly_income", description: "Declared income for screening", type: "DECIMAL(12,2)", req: "N" },
    { field: "profile_photo_url", description: "ID selfie / passport photo", type: "URL", req: "N" },
    { field: "kyc_status", description: "PENDING | VERIFIED | REJECTED | EXPIRED", type: "ENUM", req: "Y" },
    { field: "kyc_verified_by", description: "Staff member who verified (FK to staff)", type: "UUID / FK", req: "N" },
    { field: "status", description: "ACTIVE | VACATED | BLACKLISTED | SUSPENDED", type: "ENUM", req: "Y" },
];

const nokFields = [
    { field: "nok_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "tenant_id", description: "FK to tenant", type: "UUID / FK", req: "Y" },
    { field: "full_name", description: "NOK full name", type: "VARCHAR(150)", req: "Y" },
    { field: "relationship", description: "SPOUSE | PARENT | SIBLING | CHILD | FRIEND | OTHER", type: "ENUM", req: "Y" },
    { field: "phone", description: "Contact phone number", type: "VARCHAR(13)", req: "Y" },
    { field: "email", description: "NOK email", type: "EMAIL", req: "N" },
    { field: "national_id", description: "NOK ID number", type: "VARCHAR(30)", req: "N" },
    { field: "address", description: "NOK physical address", type: "TEXT", req: "N" },
];

const leaseFields = [
    { field: "lease_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "tenant_id", description: "FK to tenant", type: "UUID / FK", req: "Y" },
    { field: "unit_id", description: "FK to unit", type: "UUID / FK", req: "Y" },
    { field: "lease_start_date", description: "Commencement date", type: "DATE", req: "Y" },
    { field: "lease_end_date", description: "Expiry date (null for periodic)", type: "DATE", req: "N" },
    { field: "lease_type", description: "FIXED_TERM | PERIODIC | SHORT_STAY", type: "ENUM", req: "Y" },
    { field: "rent_amount", description: "Agreed rent at signing (KES)", type: "DECIMAL(12,2)", req: "Y" },
    { field: "deposit_amount", description: "Deposit held (KES)", type: "DECIMAL(12,2)", req: "Y" },
    { field: "deposit_status", description: "HELD | PARTIALLY_REFUNDED | FULLY_REFUNDED | FORFEITED", type: "ENUM", req: "Y" },
    { field: "rent_due_day", description: "Day of month rent is due (1–28)", type: "INT", req: "Y" },
    { field: "grace_period_days", description: "Days before late penalty applies", type: "INT", req: "Y" },
    { field: "late_penalty_type", description: "FIXED | PERCENTAGE", type: "ENUM", req: "N" },
    { field: "late_penalty_value", description: "Penalty amount or % per overdue period", type: "DECIMAL(8,2)", req: "N" },
    { field: "notice_period_days", description: "Required notice before vacating", type: "INT", req: "Y" },
    { field: "vacate_date", description: "Actual vacate date (if applicable)", type: "DATE", req: "N" },
    { field: "vacate_reason", description: "VOLUNTARY | EVICTION | LEASE_EXPIRY | TRANSFER", type: "ENUM", req: "N" },
    { field: "signed_agreement_url", description: "PDF of signed lease agreement", type: "URL", req: "N" },
];

const walletFields = [
    { field: "wallet_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "tenant_id", description: "FK — one wallet per tenant", type: "UUID / FK", req: "Y" },
    { field: "balance", description: "Current credit balance (KES) — can be negative (arrears)", type: "DECIMAL(14,2)", req: "Y" },
    { field: "total_paid", description: "Cumulative amount received from tenant", type: "DECIMAL(14,2)", req: "Y" },
    { field: "total_billed", description: "Cumulative amount billed to tenant", type: "DECIMAL(14,2)", req: "Y" },
    { field: "last_transaction_at", description: "Timestamp of last credit/debit", type: "TIMESTAMP", req: "Y" },
    { field: "auto_apply_credit", description: "Auto-apply wallet credit to new bills", type: "BOOLEAN", req: "Y" },
];

const lifecycleSteps = [
    { label: "Onboarding", desc: "Profile creation, ID verification" },
    { label: "KYC", desc: "Document upload & staff verification" },
    { label: "Lease Signing", desc: "Unit allocation, agreement PDF" },
    { label: "Active Tenancy", desc: "Billing, payments, communications" },
    { label: "Notice Period", desc: "Vacate notice filed by tenant" },
    { label: "Off-boarding", desc: "Deposit processing, unit handover" },
];

export default function TenantModule() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 4 · Tenant Module"
                title="Tenant Module"
                description="Manages the full lifecycle of a tenancy — from onboarding and KYC verification, through active occupancy with wallet management, to vacating and off-boarding."
            />

            <SectionCard title="Tenancy Lifecycle">
                <div className="flex flex-wrap gap-2 items-center">
                    {lifecycleSteps.map((step, i) => (
                        <div key={step.label} className="flex items-center gap-2">
                            <div className="rounded-lg border border-[#1a2540] bg-[#080d1a] px-3 py-2 text-center min-w-[100px]">
                                <div className="text-[#00d4aa] text-[11px] font-mono mb-0.5">{i + 1}</div>
                                <div className="text-white text-[12px] font-semibold">{step.label}</div>
                                <div className="text-[#4a6080] text-[10px]">{step.desc}</div>
                            </div>
                            {i < lifecycleSteps.length - 1 && <span className="text-[#2a4060] text-lg">→</span>}
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="4.1 Tenant Profile">
                <FieldTable fields={tenantFields} />
            </SectionCard>

            <SectionCard title="4.2 Next of Kin / Emergency Contact">
                <FieldTable fields={nokFields} />
            </SectionCard>

            <SectionCard title="4.3 Tenancy (Lease) Record">
                <FieldTable fields={leaseFields} />
            </SectionCard>

            <SectionCard title="4.4 Tenant Wallet">
                <div className="mb-4 rounded-xl border border-[#f59e0b]/20 bg-[#f59e0b]/5 p-4 text-[#f59e0b] text-[13px]">
                    Every tenant has a virtual wallet. Payments made in advance, refunds, and credits are held here and automatically applied against the next bill. A negative balance indicates arrears.
                </div>
                <FieldTable fields={walletFields} />
            </SectionCard>
        </PageWrapper>
    );
}
