import { PageWrapper, PageHeader, SectionCard } from "../components/UI";
import { Bell, Zap, ArrowRight } from "lucide-react";

const automations = [
    { trigger: "Rent Due Reminder", action: "X days before rent due date → SMS + Email to tenant", icon: "📅" },
    { trigger: "Overdue Rent Alert", action: "1, 3, 7, 14 days after due date → escalating SMS/Email", icon: "⚠️" },
    { trigger: "Payment Received", action: "Instant SMS + Email receipt upon M-Pesa/bank confirmation", icon: "✅" },
    { trigger: "Bill Generated", action: "SMS + Email on new bill creation with amount and due date", icon: "📄" },
    { trigger: "Lease Expiry Notice", action: "30 and 7 days before lease end → renewal prompt", icon: "📋" },
    { trigger: "Vacate Confirmation", action: "Automated notice sent to tenant on vacate processing", icon: "🚪" },
    { trigger: "Low Wallet Balance", action: "Alert if tenant wallet balance drops below configurable threshold", icon: "💰" },
    { trigger: "Meter Reading Due", action: "Monthly reminder to property manager to capture readings", icon: "🔌" },
    { trigger: "Approval Pending", action: "In-app + Email notification to admin for pending approvals", icon: "⏳" },
    { trigger: "KYC Expiry", action: "Alert when tenant KYC document approaches expiry date", icon: "🆔" },
];

export function Notifications() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 11 · Notifications & Automation"
                title="Notifications & Automation"
                description="The automation engine triggers communications and system actions based on configurable rules, reducing manual workload for property managers."
            />

            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="rounded-xl border border-[#00d4aa]/20 bg-[#00d4aa]/5 p-4 text-center">
                    <Bell size={20} className="text-[#00d4aa] mx-auto mb-2" />
                    <div className="text-[#00d4aa] font-bold">10</div>
                    <div className="text-[#4a6080] text-[11px]">Trigger Events</div>
                </div>
                <div className="rounded-xl border border-[#0099ff]/20 bg-[#0099ff]/5 p-4 text-center">
                    <Zap size={20} className="text-[#0099ff] mx-auto mb-2" />
                    <div className="text-[#0099ff] font-bold">Auto</div>
                    <div className="text-[#4a6080] text-[11px]">System-Triggered</div>
                </div>
                <div className="rounded-xl border border-[#8b5cf6]/20 bg-[#8b5cf6]/5 p-4 text-center">
                    <ArrowRight size={20} className="text-[#8b5cf6] mx-auto mb-2" />
                    <div className="text-[#8b5cf6] font-bold">SMS+Email</div>
                    <div className="text-[#4a6080] text-[11px]">Multi-Channel</div>
                </div>
            </div>

            <SectionCard title="Automation Rules">
                <div className="space-y-2">
                    {automations.map(a => (
                        <div key={a.trigger} className="flex gap-4 rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 hover:border-[#2a3a50] transition-colors">
                            <span className="text-xl flex-shrink-0">{a.icon}</span>
                            <div>
                                <div className="text-white font-semibold text-[13px] mb-1">{a.trigger}</div>
                                <div className="text-[#5a7898] text-[12px]">{a.action}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
