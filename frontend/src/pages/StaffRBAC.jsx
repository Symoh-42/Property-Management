import { PageWrapper, PageHeader, SectionCard, FieldTable } from "../components/UI";

const staffFields = [
    { field: "staff_id", description: "UUID primary key", type: "UUID", req: "Y" },
    { field: "full_name", description: "Legal name", type: "VARCHAR(150)", req: "Y" },
    { field: "employee_code", description: "Internal HR code", type: "VARCHAR(20)", req: "Y" },
    { field: "phone", description: "Staff contact number", type: "VARCHAR(13)", req: "Y" },
    { field: "email", description: "Work email (login credential)", type: "EMAIL", req: "Y" },
    { field: "password_hash", description: "Bcrypt/Argon2 hashed password", type: "HASH", req: "Y" },
    { field: "role_id", description: "FK to assigned role", type: "UUID / FK", req: "Y" },
    { field: "properties_access", description: "Array of property UUIDs staff can access (empty = all)", type: "JSON", req: "N" },
    { field: "2fa_enabled", description: "TOTP or SMS 2FA enforced", type: "BOOLEAN", req: "Y" },
    { field: "last_login_at", description: "Last successful login timestamp", type: "TIMESTAMP", req: "N" },
    { field: "login_attempts", description: "Failed login counter (lockout after 5)", type: "INT", req: "Y" },
    { field: "status", description: "ACTIVE | SUSPENDED | TERMINATED", type: "ENUM", req: "Y" },
    { field: "created_by", description: "Admin who created the account", type: "UUID / FK", req: "Y" },
];

const roles = [
    {
        role: "Super Admin",
        color: "#ef4444",
        capabilities: "All permissions. System-level configuration. Cannot be restricted.",
        badge: "Unrestricted",
    },
    {
        role: "Property Admin",
        color: "#f59e0b",
        capabilities: "Full CRUD on assigned properties. Approves all sensitive operations.",
        badge: "Approver",
    },
    {
        role: "Property Manager",
        color: "#00d4aa",
        capabilities: "Create/edit tenants, bills, payments. Cannot delete or approve.",
        badge: "Operator",
    },
    {
        role: "Finance Officer",
        color: "#0099ff",
        capabilities: "View/process payments. Generate financial reports. No tenant CRUD.",
        badge: "Finance",
    },
    {
        role: "Maintenance Staff",
        color: "#8b5cf6",
        capabilities: "View units and maintenance requests. Cannot access financials.",
        badge: "Limited",
    },
    {
        role: "Viewer / Auditor",
        color: "#5a7898",
        capabilities: "Read-only access across all modules. No write permissions.",
        badge: "Read-Only",
    },
    {
        role: "Custom Role",
        color: "#ec4899",
        capabilities: "Admin-defined permission set — granular module-level toggles.",
        badge: "Configurable",
    },
];

const approvalOps = [
    { op: "Tenant Deletion", desc: "Permanent removal of tenant record" },
    { op: "Tenant Vacating", desc: "Marking a tenancy as vacated + deposit processing" },
    { op: "Bill Waiver / Void", desc: "Zeroing or cancelling an existing bill" },
    { op: "Payment Reversal", desc: "Reversing a processed payment" },
    { op: "Lease Amendment", desc: "Changing rent, deposit, or lease dates" },
    { op: "Staff Account Creation", desc: "Onboarding new staff with role assignment" },
    { op: "Role Permission Edit", desc: "Modifying RBAC permissions for any role" },
    { op: "Property Deactivation", desc: "Taking a property offline" },
    { op: "Bulk SMS / Email", desc: "Mass communication to all tenants" },
    { op: "Data Export", desc: "Exporting tenant PII or financial data" },
];

export default function StaffRBAC() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 8 · Staff, Roles & RBAC"
                title="Staff, Roles & RBAC"
                description="Multi-tier Role-Based Access Control (RBAC) system. Every sensitive action requires approval from a designated Staff Admin. All role assignments and permission changes are audit-logged."
            />

            <SectionCard title="8.2 Roles & Permissions Matrix">
                <div className="space-y-2">
                    {roles.map(r => (
                        <div key={r.role} className="flex flex-wrap items-center gap-3 rounded-xl border border-[#1a2540] bg-[#080d1a] p-4">
                            <div className="flex items-center gap-2 min-w-[180px]">
                                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: r.color }} />
                                <span className="text-white font-semibold text-[13px]">{r.role}</span>
                                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded border" style={{ color: r.color, borderColor: r.color + "40", backgroundColor: r.color + "10" }}>
                                    {r.badge}
                                </span>
                            </div>
                            <span className="text-[#8aabb0] text-[12px] flex-1">{r.capabilities}</span>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="8.1 Staff Profile">
                <FieldTable fields={staffFields} />
            </SectionCard>

            <SectionCard title="8.3 Approval Workflow — Sensitive Operations">
                <div className="mb-4 rounded-xl border border-[#ef4444]/20 bg-[#ef4444]/5 p-4 text-[#ef4444] text-[13px]">
                    The following operations require a second Staff Admin approval before execution. Requests are queued in an <strong>Approval Inbox</strong> and the initiator is notified of the outcome.
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {approvalOps.map(op => (
                        <div key={op.op} className="flex gap-3 rounded-lg border border-[#1a2540] bg-[#080d1a] p-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] flex-shrink-0 mt-1.5" />
                            <div>
                                <div className="text-white text-[12px] font-semibold">{op.op}</div>
                                <div className="text-[#5a7898] text-[11px]">{op.desc}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </SectionCard>
        </PageWrapper>
    );
}
