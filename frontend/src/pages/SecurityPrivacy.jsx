import { PageWrapper, PageHeader, SectionCard } from "../components/UI";
import { Lock, Shield, Key, Database, Eye, RefreshCw } from "lucide-react";

const securityItems = [
    { icon: Lock, title: "Encryption at Rest", color: "#00d4aa", details: ["AES-256 encryption for all PII fields (ID numbers, phone, email)", "Encryption keys managed via KMS (AWS KMS or equivalent)", "Credentials encrypted: API keys, SMTP passwords, gateway secrets"] },
    { icon: Shield, title: "Encryption in Transit", color: "#0099ff", details: ["TLS 1.3 enforced for all API and web traffic", "HSTS headers applied on all web endpoints", "Certificate pinning for mobile app API calls"] },
    { icon: Key, title: "Authentication", color: "#8b5cf6", details: ["Email + password with mandatory 2FA for all staff", "TOTP app (Google Authenticator) or SMS OTP", "Session: JWT tokens with 8-hour expiry, refresh tokens rotated on use"] },
    { icon: Database, title: "Password Policy", color: "#f59e0b", details: ["Minimum 10 characters with complexity enforced", "Bcrypt / Argon2id hashing algorithm", "Account lockout after 5 failed login attempts"] },
    { icon: Eye, title: "PII Data Protection", color: "#ec4899", details: ["Tenant PII masked in logs and exports for non-admin roles", "Subject access requests supported (Kenya DPA 2019)", "Purpose limitation & data minimisation principles enforced"] },
    { icon: RefreshCw, title: "Backup & Recovery", color: "#10b981", details: ["Daily automated backups with 30-day retention", "Point-in-time recovery (PITR) capability", "Geo-redundant storage for disaster recovery"] },
];

const complianceItems = [
    { label: "Kenya Data Protection Act 2019", value: "Full compliance — purpose limitation, data minimisation, breach notification within 72 hours" },
    { label: "Data Retention", value: "7-year minimum for financial records post-tenant vacating" },
    { label: "Penetration Testing", value: "Annual third-party pentest. Vulnerability disclosure policy maintained." },
    { label: "Rate Limiting", value: "API rate limiting per staff session to prevent scraping and brute-force attacks" },
    { label: "Audit Logging", value: "All state changes immutably logged with SHA-256 checksum and actor attribution" },
];

export default function SecurityPrivacy() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 13 · Security & Data Privacy"
                title="Security & Data Privacy"
                description="OhmSpace PMS implements enterprise-grade security controls and complies with Kenya's Data Protection Act 2019, protecting tenant PII and financial data at every layer."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {securityItems.map(item => {
                    const Icon = item.icon;
                    return (
                        <div key={item.title} className="rounded-xl border border-[#1a2540] bg-[#080d1a] p-5">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.color + "20" }}>
                                    <Icon size={16} style={{ color: item.color }} />
                                </div>
                                <span className="text-white font-semibold text-[13px]">{item.title}</span>
                            </div>
                            <ul className="space-y-1.5">
                                {item.details.map(d => (
                                    <li key={d} className="flex items-start gap-2 text-[12px] text-[#8aabb0]">
                                        <span className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-1.5" style={{ backgroundColor: item.color }} />
                                        {d}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>

            <SectionCard title="Compliance & Governance">
                <div className="space-y-3">
                    {complianceItems.map(c => (
                        <div key={c.label} className="flex flex-wrap gap-4 rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="text-[#00d4aa] font-semibold text-[13px] min-w-[220px]">{c.label}</div>
                            <div className="text-[#8aabb0] text-[12px] flex-1">{c.value}</div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
