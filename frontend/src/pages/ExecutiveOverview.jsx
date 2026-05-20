import { Building2, Users, CreditCard, MessageSquare, ShieldCheck, BarChart3, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { PageWrapper } from "../components/UI";

const stats = [
    { label: "Core Modules", value: "8", icon: Building2, color: "from-[#00d4aa] to-[#0099ff]" },
    { label: "Integration Points", value: "12", icon: CreditCard, color: "from-[#f59e0b] to-[#ef4444]" },
    { label: "RBAC Roles", value: "7", icon: ShieldCheck, color: "from-[#8b5cf6] to-[#ec4899]" },
    { label: "Report Types", value: "12", icon: BarChart3, color: "from-[#0099ff] to-[#8b5cf6]" },
];

const modules = [
    { path: "/property", label: "Property Module", icon: Building2, desc: "Asset registry, floors, units, utilities", color: "#00d4aa" },
    { path: "/tenants", label: "Tenant Module", icon: Users, desc: "Onboarding, KYC, wallets, leases", color: "#0099ff" },
    { path: "/billing", label: "Billing & Charges", icon: CreditCard, desc: "Recurring bills, statements, aging", color: "#f59e0b" },
    { path: "/payments", label: "Payments Module", icon: CreditCard, desc: "M-Pesa, bank reconciliation, receipts", color: "#10b981" },
    { path: "/communications", label: "Communications", icon: MessageSquare, desc: "SMS, email, templates, logs", color: "#8b5cf6" },
    { path: "/staff", label: "Staff & RBAC", icon: ShieldCheck, desc: "Roles, permissions, approvals", color: "#ec4899" },
    { path: "/audit", label: "Audit & Compliance", icon: ShieldCheck, desc: "Immutable logs, DPA compliance", color: "#ef4444" },
    { path: "/reporting", label: "Reporting & Analytics", icon: BarChart3, desc: "Revenue, occupancy, arrears dashboards", color: "#06b6d4" },
];

export default function ExecutiveOverview() {
    return (
        <PageWrapper>
            {/* Hero */}
            <div className="mb-10 relative">
                <div className="absolute -top-4 -left-4 w-72 h-72 rounded-full bg-[#00d4aa]/5 blur-3xl pointer-events-none" />
                <div className="relative">
                    <div className="text-[11px] font-mono text-[#00d4aa] tracking-widest uppercase mb-3">Section 1 · Executive Overview</div>
                    <h1 className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight">
                        OhmSpace Property<br />
                        <span className="bg-gradient-to-r from-[#00d4aa] to-[#0099ff] bg-clip-text text-transparent">Management System</span>
                    </h1>
                    <p className="text-[#5a7898] text-sm leading-relaxed max-w-2xl mb-6">
                        A fully integrated, cloud-native platform engineered to manage the complete lifecycle of real estate assets
                        in the Kenyan market. Designed for property managers, landlords, tenants, and finance teams — with deep
                        integration into M-Pesa (Daraja API), local bank systems, and Kenyan telco SMS gateways.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {["Cloud-Native", "M-Pesa Integrated", "Kenya DPA 2019 Compliant", "Multi-Property", "RBAC Secured"].map(tag => (
                            <span key={tag} className="text-[11px] font-mono bg-[#1a2540] text-[#5a7898] px-3 py-1 rounded-full border border-[#1a2540]">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                {stats.map(stat => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.label} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                                <Icon size={15} className="text-white" />
                            </div>
                            <div className="text-2xl font-bold text-white">{stat.value}</div>
                            <div className="text-[#4a6080] text-[11px] mt-0.5">{stat.label}</div>
                        </div>
                    );
                })}
            </div>

            {/* Key capabilities */}
            <div className="mb-10 rounded-xl border border-[#1a2540] bg-[#080d1a] p-6">
                <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 rounded bg-gradient-to-b from-[#00d4aa] to-[#0099ff] inline-block" />
                    Platform Capabilities
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                        "Property onboarding & unit configuration",
                        "Full tenant lifecycle management & KYC",
                        "Automated recurring & ad hoc billing engine",
                        "M-Pesa STK Push & bank reconciliation",
                        "Multi-channel SMS (Safaricom/Airtel) & Email",
                        "Granular role-based access control (RBAC)",
                        "Immutable audit logging & DPA compliance",
                        "Real-time reporting & analytics dashboards",
                        "Automated notifications & escalation workflows",
                        "OpenAPI 3.0 REST API & webhook support",
                        "KRA eTIMS integration for VAT compliance",
                        "Multi-property consolidated reporting",
                    ].map(cap => (
                        <div key={cap} className="flex items-center gap-2 text-[13px] text-[#8aabb0]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00d4aa] flex-shrink-0" />
                            {cap}
                        </div>
                    ))}
                </div>
            </div>

            {/* Module Grid */}
            <div>
                <h2 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 rounded bg-gradient-to-b from-[#00d4aa] to-[#0099ff] inline-block" />
                    System Modules — Click to Explore
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {modules.map(mod => {
                        const Icon = mod.icon;
                        return (
                            <Link
                                key={mod.path}
                                to={mod.path}
                                className="group rounded-xl border border-[#1a2540] bg-[#080d1a] p-4 hover:border-[#2a3a50] hover:bg-[#0d1525] transition-all duration-200"
                            >
                                <Icon size={18} className="mb-3" style={{ color: mod.color }} />
                                <div className="text-white text-[13px] font-semibold mb-1">{mod.label}</div>
                                <div className="text-[#4a6080] text-[11px] mb-3 leading-relaxed">{mod.desc}</div>
                                <div className="flex items-center gap-1 text-[11px] font-mono" style={{ color: mod.color }}>
                                    Explore <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </PageWrapper>
    );
}
