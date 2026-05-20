import { PageWrapper, PageHeader, SectionCard, FieldTable } from "../components/UI";

const billFields = [
    { field: "bill_id", description: "UUID primary key", type: "UUID", req: "Y" },
    { field: "bill_number", description: "Human-readable sequential reference (e.g. INV-2025-00123)", type: "VARCHAR(25)", req: "Y" },
    { field: "tenant_id", description: "FK to tenant", type: "UUID / FK", req: "Y" },
    { field: "unit_id", description: "FK to unit billed", type: "UUID / FK", req: "Y" },
    { field: "property_id", description: "FK to property", type: "UUID / FK", req: "Y" },
    { field: "bill_type", description: "RENT | WATER | ELECTRICITY | GAS | WIFI | SERVICE_CHARGE | GARBAGE | DEPOSIT | PENALTY | REPAIR | LEGAL_FEES | OTHER", type: "ENUM", req: "Y" },
    { field: "description", description: "Free-text description of the charge", type: "TEXT", req: "N" },
    { field: "period_start / end", description: "Billing period (e.g. 01 Jan – 31 Jan 2025)", type: "DATE", req: "Y" },
    { field: "bill_date", description: "Date the bill was raised", type: "DATE", req: "Y" },
    { field: "due_date", description: "Payment due date", type: "DATE", req: "Y" },
    { field: "amount", description: "Gross bill amount (KES)", type: "DECIMAL(12,2)", req: "Y" },
    { field: "tax_amount", description: "VAT or levy if applicable", type: "DECIMAL(10,2)", req: "N" },
    { field: "total_amount", description: "amount + tax_amount", type: "DECIMAL(12,2)", req: "Y" },
    { field: "amount_paid", description: "Amount received against this bill", type: "DECIMAL(12,2)", req: "Y" },
    { field: "balance_due", description: "total_amount – amount_paid", type: "DECIMAL(12,2)", req: "Y" },
    { field: "status", description: "UNPAID | PARTIAL | PAID | OVERDUE | WAIVED | VOID", type: "ENUM", req: "Y" },
    { field: "recurrence_id", description: "FK to recurrence schedule if auto-generated", type: "UUID / FK", req: "N" },
    { field: "created_by", description: "Staff member who raised the bill", type: "UUID / FK", req: "Y" },
    { field: "approved_by", description: "Staff admin who approved (for manual bills)", type: "UUID / FK", req: "N" },
    { field: "notes", description: "Internal notes visible to staff only", type: "TEXT", req: "N" },
];

const meterFields = [
    { field: "reading_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "unit_id", description: "FK to unit", type: "UUID / FK", req: "Y" },
    { field: "utility_type", description: "ELECTRICITY | WATER | GAS", type: "ENUM", req: "Y" },
    { field: "previous_reading", description: "Previous meter value", type: "DECIMAL(10,3)", req: "Y" },
    { field: "current_reading", description: "Current meter value", type: "DECIMAL(10,3)", req: "Y" },
    { field: "units_consumed", description: "current – previous", type: "DECIMAL(10,3)", req: "Y" },
    { field: "rate_per_unit", description: "KES per unit at time of reading", type: "DECIMAL(8,4)", req: "Y" },
    { field: "amount_due", description: "units_consumed × rate_per_unit", type: "DECIMAL(12,2)", req: "Y" },
    { field: "reading_date", description: "Date reading was taken", type: "DATE", req: "Y" },
    { field: "read_by", description: "Staff or automated (IoT)", type: "VARCHAR(60)", req: "Y" },
    { field: "photo_evidence_url", description: "Photo of meter reading for audit", type: "URL", req: "N" },
];

const billTypes = ["RENT", "WATER", "ELECTRICITY", "GAS", "WIFI", "SERVICE_CHARGE", "GARBAGE", "DEPOSIT", "PENALTY", "REPAIR", "LEGAL_FEES", "OTHER"];
const statusColors = { UNPAID: "yellow", PARTIAL: "blue", PAID: "green", OVERDUE: "red", WAIVED: "default", VOID: "default" };

export default function BillingModule() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 5 · Billing & Charges"
                title="Billing & Charges Module"
                description="Generates, tracks, and ages all charges against tenants. Supports automated recurring billing (rent, utilities) and ad hoc one-off charges (repairs, penalties). Statements and receipts generated as PDFs."
            />

            <SectionCard title="Supported Bill Types">
                <div className="flex flex-wrap gap-2">
                    {billTypes.map(t => (
                        <span key={t} className="font-mono text-[11px] bg-[#1a2540] text-[#8aabb0] px-2.5 py-1 rounded border border-[#1a2540]">{t}</span>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Bill Status Flow">
                <div className="flex flex-wrap items-center gap-3">
                    {Object.entries(statusColors).map(([status, color], i, arr) => {
                        const colors = {
                            yellow: "border-[#f59e0b]/30 bg-[#f59e0b]/10 text-[#f59e0b]",
                            blue: "border-[#0099ff]/30 bg-[#0099ff]/10 text-[#0099ff]",
                            green: "border-[#00d4aa]/30 bg-[#00d4aa]/10 text-[#00d4aa]",
                            red: "border-[#ef4444]/30 bg-[#ef4444]/10 text-[#ef4444]",
                            default: "border-[#1a2540] bg-[#080d1a] text-[#5a7898]",
                        };
                        return (
                            <div key={status} className="flex items-center gap-2">
                                <span className={`font-mono text-[11px] px-3 py-1.5 rounded border ${colors[color]}`}>{status}</span>
                                {i < arr.length - 1 && <span className="text-[#2a4060]">→</span>}
                            </div>
                        );
                    })}
                </div>
            </SectionCard>

            <SectionCard title="5.1 Bill Record">
                <FieldTable fields={billFields} />
            </SectionCard>

            <SectionCard title="5.2 Meter Reading (Utility Billing)">
                <div className="mb-4 rounded-xl border border-[#0099ff]/20 bg-[#0099ff]/5 p-4 text-[#0099ff] text-[13px]">
                    Formula: <span className="font-mono">amount_due = units_consumed × rate_per_unit</span><br />
                    where <span className="font-mono">units_consumed = current_reading − previous_reading</span>
                </div>
                <FieldTable fields={meterFields} />
            </SectionCard>
        </PageWrapper>
    );
}
