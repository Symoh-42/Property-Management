import { HashRouter as Router, Routes, Route, NavLink, useLocation } from "react-router-dom";
import {
    Building2, Users, Receipt, CreditCard, MessageSquare, ShieldCheck,
    FileText, BarChart3, Bell, Plug, Lock, Settings2, BookOpen,
    ChevronRight, Menu, X, Home, Zap
} from "lucide-react";
import { useState } from "react";

import ExecutiveOverview from "./pages/ExecutiveOverview";
import SystemArchitecture from "./pages/SystemArchitecture";
import PropertyModule from "./pages/PropertyModule";
import TenantModule from "./pages/TenantModule";
import BillingModule from "./pages/BillingModule";
import PaymentsModule from "./pages/PaymentsModule";
import CommunicationsModule from "./pages/CommunicationsModule";
import StaffRBAC from "./pages/StaffRBAC";
import AuditLogs from "./pages/AuditLogs";
import Reporting from "./pages/Reporting";
import { Notifications } from "./pages/Notifications";
import IntegrationAPI from "./pages/IntegrationAPI";
import SecurityPrivacy from "./pages/SecurityPrivacy";
import { SystemConfig } from "./pages/ConfigGlossary";
import { Glossary } from "./pages/ConfigGlossary";
import Properties from "./pages/Properties";

const navItems = [
    { path: "/", label: "Executive Overview", icon: Home, section: "intro" },
    { path: "/architecture", label: "System Architecture", icon: Zap, section: "intro" },
    { path: "/property", label: "Property Module", icon: Building2, section: "core" },
    { path: "/tenants", label: "Tenant Module", icon: Users, section: "core" },
    { path: "/billing", label: "Billing & Charges", icon: Receipt, section: "core" },
    { path: "/payments", label: "Payments Module", icon: CreditCard, section: "core" },
    { path: "/communications", label: "Communications", icon: MessageSquare, section: "ops" },
    { path: "/staff", label: "Staff & RBAC", icon: ShieldCheck, section: "ops" },
    { path: "/audit", label: "Audit & Compliance", icon: FileText, section: "ops" },
    { path: "/reporting", label: "Reporting & Analytics", icon: BarChart3, section: "ops" },
    { path: "/notifications", label: "Notifications & Automation", icon: Bell, section: "system" },
    { path: "/integration", label: "Integration & API", icon: Plug, section: "system" },
    { path: "/security", label: "Security & Privacy", icon: Lock, section: "system" },
    { path: "/config", label: "System Configuration", icon: Settings2, section: "system" },
    { path: "/glossary", label: "Glossary", icon: BookOpen, section: "system" },
];

const sectionLabels = { intro: "Overview", core: "Core Modules", ops: "Operations", system: "System" };

function Sidebar({ open, setOpen }) {
    const location = useLocation();
    const sections = [...new Set(navItems.map(i => i.section))];

    return (
        <>
            {open && <div className="fixed inset-0 bg-black/60 z-20 lg:hidden" onClick={() => setOpen(false)} />}
            <aside className={`fixed top-0 left-0 h-full z-30 flex flex-col transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0
        w-64 bg-[#0a0f1e] border-r border-[#1a2540]`}>

                {/* Logo */}
                <div className="flex items-center gap-3 px-5 py-5 border-b border-[#1a2540]">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00d4aa] to-[#0099ff] flex items-center justify-center">
                        <Building2 size={16} className="text-white" />
                    </div>
                    <div>
                        <div className="text-white font-bold text-sm tracking-wide font-mono">OHMSPACE</div>
                        <div className="text-[#4a6080] text-[10px] tracking-widest uppercase">PMS v1.0</div>
                    </div>
                    <button onClick={() => setOpen(false)} className="ml-auto lg:hidden text-[#4a6080] hover:text-white">
                        <X size={18} />
                    </button>
                </div>

                {/* Nav */}
                <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
                    {sections.map(section => (
                        <div key={section}>
                            <div className="text-[#2a4060] text-[9px] font-bold tracking-widest uppercase px-2 mb-2">
                                {sectionLabels[section]}
                            </div>
                            <ul className="space-y-0.5">
                                {navItems.filter(i => i.section === section).map(item => {
                                    const Icon = item.icon;
                                    const active = location.pathname === item.path;
                                    return (
                                        <li key={item.path}>
                                            <NavLink
                                                to={item.path}
                                                onClick={() => setOpen(false)}
                                                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] transition-all duration-150
                          ${active
                                                        ? "bg-gradient-to-r from-[#00d4aa]/20 to-[#0099ff]/10 text-[#00d4aa] border border-[#00d4aa]/20"
                                                        : "text-[#5a7898] hover:text-[#a0c0e0] hover:bg-[#111827]"
                                                    }`}
                                            >
                                                <Icon size={15} className={active ? "text-[#00d4aa]" : ""} />
                                                <span className="leading-tight">{item.label}</span>
                                                {active && <ChevronRight size={12} className="ml-auto" />}
                                            </NavLink>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    ))}
                </nav>

                <div className="px-4 py-3 border-t border-[#1a2540]">
                    <div className="text-[10px] text-[#2a4060] text-center">Confidential · Chief Technology Engineer</div>
                    <div className="text-[10px] text-[#2a4060] text-center">May 2026</div>
                </div>
            </aside>
        </>
    );
}

function Header({ setOpen }) {
    const location = useLocation();
    const current = navItems.find(i => i.path === location.pathname);
    return (
        <header className="sticky top-0 z-10 flex items-center gap-4 px-6 py-4 bg-[#050a14]/90 backdrop-blur border-b border-[#1a2540]">
            <button onClick={() => setOpen(p => !p)} className="lg:hidden text-[#4a6080] hover:text-white">
                <Menu size={20} />
            </button>
            <div>
                <div className="text-white font-semibold text-sm">{current?.label || "OhmSpace PMS"}</div>
                <div className="text-[#4a6080] text-[11px]">Architecture Specification · Internal Engineering Document</div>
            </div>
            <div className="ml-auto flex items-center gap-2">
                <span className="hidden sm:inline-block text-[10px] font-mono bg-[#00d4aa]/10 text-[#00d4aa] border border-[#00d4aa]/20 px-2.5 py-1 rounded-full">
                    Version 1.0
                </span>
            </div>
        </header>
    );
}

export default function App() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    return (
        <Router>
            <div className="min-h-screen bg-[#050a14] text-white flex">
                <Sidebar open={sidebarOpen} setOpen={setSidebarOpen} />
                <div className="flex-1 flex flex-col lg:ml-64 min-h-screen">
                    <Header setOpen={setSidebarOpen} />
                    <main className="flex-1 overflow-x-hidden">
                        <Routes>
                            <Route path="/" element={<ExecutiveOverview />} />
                            <Route path="/architecture" element={<SystemArchitecture />} />
                            <Route path="/property" element={<PropertyModule />} />
                            <Route path="/tenants" element={<TenantModule />} />
                            <Route path="/billing" element={<BillingModule />} />
                            <Route path="/payments" element={<PaymentsModule />} />
                            <Route path="/communications" element={<CommunicationsModule />} />
                            <Route path="/staff" element={<StaffRBAC />} />
                            <Route path="/audit" element={<AuditLogs />} />
                            <Route path="/reporting" element={<Reporting />} />
                            <Route path="/notifications" element={<Notifications />} />
                            <Route path="/integration" element={<IntegrationAPI />} />
                            <Route path="/security" element={<SecurityPrivacy />} />
                            <Route path="/config" element={<SystemConfig />} />
                            <Route path="/glossary" element={<Glossary />} />
                            <Route path="/properties" element={<Properties />} />

                        </Routes>
                    </main>
                </div>
            </div>
        </Router>
    );
}
