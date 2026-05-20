import { PageWrapper, PageHeader, SectionCard, FieldTable } from "../components/UI";

const paymentFields = [
    { field: "payment_id", description: "UUID primary key", type: "UUID", req: "Y" },
    { field: "payment_reference", description: "System-generated reference (e.g. PAY-2025-00456)", type: "VARCHAR(25)", req: "Y" },
    { field: "tenant_id", description: "FK to tenant", type: "UUID / FK", req: "Y" },
    { field: "bill_id", description: "FK to bill being settled (nullable for wallet top-up)", type: "UUID / FK", req: "N" },
    { field: "payment_type", description: "MPESA | BANK_TRANSFER | CASH | CHEQUE | CARD", type: "ENUM", req: "Y" },
    { field: "amount", description: "Amount received (KES)", type: "DECIMAL(12,2)", req: "Y" },
    { field: "payment_date", description: "Date/time payment was received", type: "TIMESTAMP", req: "Y" },
    { field: "status", description: "PROCESSED | UNPROCESSED | FAILED | REVERSED | DISPUTED", type: "ENUM", req: "Y" },
    { field: "processed_by", description: "Staff member who processed (cash/cheque)", type: "UUID / FK", req: "N" },
    { field: "approved_by", description: "Admin who approved the payment log", type: "UUID / FK", req: "N" },
    { field: "receipt_url", description: "Generated PDF receipt URL", type: "URL", req: "N" },
    { field: "notes", description: "Optional notes or dispute details", type: "TEXT", req: "N" },
];

const mpesaFields = [
    { field: "mpesa_transaction_id", description: "Unique Safaricom transaction code (e.g. RGH4XT8N2Q)", type: "VARCHAR(20)", req: "Y" },
    { field: "mpesa_phone", description: "Payer's M-Pesa number", type: "VARCHAR(13)", req: "Y" },
    { field: "mpesa_account_ref", description: "Paybill account number (tenant/unit code)", type: "VARCHAR(20)", req: "Y" },
    { field: "mpesa_paybill_number", description: "OhmSpace Paybill / Buy Goods number", type: "VARCHAR(10)", req: "Y" },
    { field: "mpesa_api_response", description: "Raw Daraja API callback payload (JSON)", type: "JSON", req: "Y" },
    { field: "stk_push_request_id", description: "CheckoutRequestID for STK Push flows", type: "VARCHAR(50)", req: "N" },
    { field: "callback_received_at", description: "Timestamp of Daraja callback", type: "TIMESTAMP", req: "Y" },
];

const bankFields = [
    { field: "bank_name", description: "Name of the bank", type: "VARCHAR(80)", req: "Y" },
    { field: "bank_branch", description: "Branch name/code", type: "VARCHAR(60)", req: "N" },
    { field: "account_number", description: "OhmSpace receiving account number", type: "VARCHAR(30)", req: "Y" },
    { field: "bank_reference", description: "Depositor's bank reference/slip number", type: "VARCHAR(50)", req: "Y" },
    { field: "bank_statement_date", description: "Date appearing on bank statement", type: "DATE", req: "Y" },
    { field: "reconciled", description: "Whether matched to a tenant payment record", type: "BOOLEAN", req: "Y" },
];

const banks = [
    "Cooperative Bank of Kenya", "ABSA Bank Kenya", "NCBA Bank Kenya",
    "Equity Bank Kenya", "KCB Bank Kenya", "Standard Chartered Kenya",
    "Family Bank Kenya", "I&M Bank Kenya", "Stanbic Bank Kenya",
    "DTB (Diamond Trust Bank)", "Prime Bank Kenya", "HF Group",
    "Gulf African Bank", "Sidian Bank", "Consolidated Bank of Kenya",
];

const processingStatuses = [
    { status: "PROCESSED", desc: "Fully verified and applied to tenant wallet/bill", action: "None", color: "green" },
    { status: "UNPROCESSED", desc: "Received but not yet verified by staff", action: "Staff review required", color: "yellow" },
    { status: "FAILED", desc: "Payment attempt failed at gateway level", action: "Investigate gateway error", color: "red" },
    { status: "REVERSED", desc: "Payment reversed after admin approval", action: "Wallet/bill adjusted", color: "blue" },
    { status: "DISPUTED", desc: "Tenant or bank has raised a dispute", action: "Freeze and escalate", color: "red" },
];

const colorMap = {
    green: "border-[#00d4aa]/20 bg-[#00d4aa]/5 text-[#00d4aa]",
    yellow: "border-[#f59e0b]/20 bg-[#f59e0b]/5 text-[#f59e0b]",
    red: "border-[#ef4444]/20 bg-[#ef4444]/5 text-[#ef4444]",
    blue: "border-[#0099ff]/20 bg-[#0099ff]/5 text-[#0099ff]",
};

export default function PaymentsModule() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 6 · Payments Module"
                title="Payments Module"
                description="Processes and reconciles all inflows from tenants across M-Pesa, local bank transfers, and cash. Maintains immutable payment records, links them to bills, and updates the tenant wallet."
            />

            <SectionCard title="Payment Methods">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {["MPESA", "BANK_TRANSFER", "CASH", "CHEQUE", "CARD"].map(method => (
                        <div key={method} className="rounded-lg border border-[#1a2540] bg-[#080d1a] p-3 text-center">
                            <span className="font-mono text-[#00d4aa] text-[11px]">{method}</span>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="6.1 Payment Record">
                <FieldTable fields={paymentFields} />
            </SectionCard>

            <SectionCard title="6.2 M-Pesa Integration Details (Daraja API)">
                <div className="mb-4 rounded-xl border border-[#00d4aa]/20 bg-[#00d4aa]/5 p-4">
                    <div className="text-[#00d4aa] font-semibold text-sm mb-2">Daraja API Flow</div>
                    <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#8aabb0]">
                        {["Tenant initiates payment", "STK Push sent to phone", "Tenant confirms PIN", "Daraja callback received", "Payment logged & reconciled", "Receipt generated"].map((step, i, arr) => (
                            <span key={step} className="flex items-center gap-2">
                                <span>{step}</span>
                                {i < arr.length - 1 && <span className="text-[#2a4060]">→</span>}
                            </span>
                        ))}
                    </div>
                </div>
                <FieldTable fields={mpesaFields} />
            </SectionCard>

            <SectionCard title="Processing Status Reference">
                <div className="space-y-2">
                    {processingStatuses.map(s => (
                        <div key={s.status} className={`flex flex-wrap items-start gap-4 rounded-lg border p-3 ${colorMap[s.color]}`}>
                            <span className="font-mono text-[11px] font-bold w-28 flex-shrink-0">{s.status}</span>
                            <span className="text-[12px] flex-1">{s.desc}</span>
                            <span className="text-[11px] opacity-80 italic">{s.action}</span>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="6.3 Bank Payment Details">
                <div className="mb-4">
                    <div className="text-[11px] text-[#4a6080] uppercase tracking-wider mb-3">Supported Banks for Transfer Reconciliation</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                        {banks.map(b => (
                            <div key={b} className="rounded-lg border border-[#1a2540] bg-[#080d1a] px-3 py-2 text-[11px] text-[#8aabb0]">{b}</div>
                        ))}
                    </div>
                </div>
                <FieldTable fields={bankFields} />
            </SectionCard>
        </PageWrapper>
    );
}
