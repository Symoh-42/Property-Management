import { PageWrapper, PageHeader, SectionCard } from "../components/UI";
import { BarChart3, Users, TrendingUp, FileText, Zap, CreditCard, Clock, BookOpen, DollarSign, ShieldCheck, RefreshCw, Wrench } from "lucide-react";

const reports = [
    { name: "Rent Roll", icon: BookOpen, color: "#00d4aa", desc: "All units, tenants, current rent, balance due, and last payment. Monthly snapshot.", tags: ["Monthly", "Financial"] },
    { name: "Occupancy Report", icon: Users, color: "#0099ff", desc: "Occupied vs vacant vs under-maintenance units by property/floor. Trend over time.", tags: ["Operational", "Trend"] },
    { name: "Arrears & Aging Report", icon: Clock, color: "#ef4444", desc: "Tenants with outstanding balances, bucketed: 0–30, 31–60, 61–90, 90+ days.", tags: ["Financial", "Risk"] },
    { name: "Revenue Summary", icon: TrendingUp, color: "#f59e0b", desc: "Total collected vs expected by property, month, and payment method.", tags: ["Financial", "Monthly"] },
    { name: "Utility Billing Report", icon: Zap, color: "#8b5cf6", desc: "Utility charges raised vs paid per unit per period. Meter reading history.", tags: ["Utilities", "Monthly"] },
    { name: "Payment Method Breakdown", icon: CreditCard, color: "#ec4899", desc: "Revenue split: M-Pesa | Bank | Cash | Cheque.", tags: ["Financial", "Analytics"] },
    { name: "Lease Expiry Forecast", icon: FileText, color: "#06b6d4", desc: "Leases expiring in next 30/60/90 days for renewal follow-up.", tags: ["Operational", "Forecast"] },
    { name: "Tenant Ledger", icon: BookOpen, color: "#10b981", desc: "Full transaction history for a single tenant (bills, payments, wallet).", tags: ["Financial", "Tenant"] },
    { name: "Deposit Liability Report", icon: DollarSign, color: "#f59e0b", desc: "Total deposits held, refunded, and forfeited by property.", tags: ["Financial", "Compliance"] },
    { name: "Staff Activity Report", icon: ShieldCheck, color: "#5a7898", desc: "Actions performed by each staff member (for compliance).", tags: ["Compliance", "RBAC"] },
    { name: "M-Pesa Reconciliation", icon: RefreshCw, color: "#00d4aa", desc: "Daraja callbacks vs processed payments — unmatched transactions.", tags: ["Financial", "M-Pesa"] },
    { name: "Maintenance Cost Report", icon: Wrench, color: "#8b5cf6", desc: "Repair charges raised vs collected. (Future: work order integration)", tags: ["Operational", "Future"] },
];

const exportFormats = ["PDF", "Excel (.xlsx)", "CSV", "Scheduled Email"];
const frequencies = ["On-Demand", "Daily", "Weekly", "Monthly", "Quarterly"];

export default function Reporting() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 10 · Reporting & Analytics"
                title="Reporting & Analytics"
                description="Comprehensive reporting suite accessible to authorized staff. Reports are generated on-demand or on schedule, exportable as PDF/Excel, and can be emailed automatically to property owners."
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                <div className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 text-center">
                    <div className="text-2xl font-bold text-[#00d4aa]">12</div>
                    <div className="text-[#4a6080] text-[11px] mt-1">Report Types</div>
                </div>
                <div className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 text-center">
                    <div className="text-2xl font-bold text-[#0099ff]">4</div>
                    <div className="text-[#4a6080] text-[11px] mt-1">Export Formats</div>
                </div>
                <div className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 text-center">
                    <div className="text-2xl font-bold text-[#f59e0b]">Auto</div>
                    <div className="text-[#4a6080] text-[11px] mt-1">Scheduled Delivery</div>
                </div>
                <div className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 text-center">
                    <div className="text-2xl font-bold text-[#8b5cf6]">RBAC</div>
                    <div className="text-[#4a6080] text-[11px] mt-1">Access Controlled</div>
                </div>
            </div>

            <SectionCard title="Export Formats & Delivery">
                <div className="flex flex-wrap gap-3 mb-3">
                    {exportFormats.map(f => (
                        <span key={f} className="font-mono text-[11px] bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/20 px-3 py-1.5 rounded">{f}</span>
                    ))}
                </div>
                <div className="flex flex-wrap gap-2">
                    {frequencies.map(f => (
                        <span key={f} className="font-mono text-[11px] bg-[#1a2540] text-[#7a9abb] px-2.5 py-1 rounded border border-[#1a2540]">{f}</span>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="Available Reports">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {reports.map(r => {
                        const Icon = r.icon;
                        return (
                            <div key={r.name} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 hover:border-[#2a3a50] transition-colors">
                                <div className="flex items-center gap-2 mb-2">
                                    <Icon size={16} style={{ color: r.color }} />
                                    <span className="text-white text-[13px] font-semibold">{r.name}</span>
                                </div>
                                <p className="text-[#5a7898] text-[12px] mb-3 leading-relaxed">{r.desc}</p>
                                <div className="flex flex-wrap gap-1">
                                    {r.tags.map(tag => (
                                        <span key={tag} className="font-mono text-[10px] px-1.5 py-0.5 rounded"
                                            style={{ color: r.color, backgroundColor: r.color + "15", border: `1px solid ${r.color}30` }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </SectionCard>

            <SectionCard title="Arrears Aging Buckets">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { label: "Current", range: "0–30 days", color: "#00d4aa" },
                        { label: "Overdue", range: "31–60 days", color: "#f59e0b" },
                        { label: "Delinquent", range: "61–90 days", color: "#ef4444" },
                        { label: "Critical", range: "90+ days", color: "#7f1d1d" },
                    ].map(b => (
                        <div key={b.label} className="rounded-xl border p-4 text-center" style={{ borderColor: b.color + "40", backgroundColor: b.color + "08" }}>
                            <div className="font-bold text-base mb-1" style={{ color: b.color }}>{b.label}</div>
                            <div className="font-mono text-[11px]" style={{ color: b.color + "aa" }}>{b.range}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
