import { PageWrapper, PageHeader, SectionCard, FieldTable } from "../components/UI";

const smsConfigFields = [
    { field: "sms_config_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "sender_name", description: "Alphanumeric sender ID registered with Safaricom/Airtel (max 11 chars)", type: "VARCHAR(11)", req: "Y" },
    { field: "gateway_provider", description: "SAFARICOM_BIZ | AIRTEL_BUSINESS | AFRICA_TALKING | VONAGE | TWILIO", type: "ENUM", req: "Y" },
    { field: "api_key / api_secret", description: "Gateway credentials (encrypted at rest)", type: "ENCRYPTED", req: "Y" },
    { field: "shortcode", description: "Numeric shortcode if used for 2-way SMS", type: "VARCHAR(10)", req: "N" },
    { field: "default_for_property", description: "Property this sender ID is linked to", type: "UUID / FK", req: "N" },
    { field: "status", description: "ACTIVE | INACTIVE | SUSPENDED", type: "ENUM", req: "Y" },
    { field: "monthly_sms_limit", description: "Cap to control spend", type: "INT", req: "N" },
];

const emailConfigFields = [
    { field: "email_config_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "from_name", description: "Display name (e.g. 'OhmSpace Properties')", type: "VARCHAR(80)", req: "Y" },
    { field: "from_email", description: "Sender address (e.g. noreply@ohmspace.co.ke)", type: "EMAIL", req: "Y" },
    { field: "reply_to_email", description: "Reply-to address for tenant replies", type: "EMAIL", req: "N" },
    { field: "smtp_host / port", description: "SMTP server details or API endpoint", type: "VARCHAR(80)", req: "Y" },
    { field: "provider", description: "SENDGRID | MAILGUN | AWS_SES | SMTP | POSTMARK", type: "ENUM", req: "Y" },
    { field: "api_key", description: "Provider API key (encrypted)", type: "ENCRYPTED", req: "Y" },
    { field: "email_signature_html", description: "Default email footer/signature", type: "HTML", req: "N" },
    { field: "bcc_email", description: "BCC all outbound to audit mailbox", type: "EMAIL", req: "N" },
];

const messageLogFields = [
    { field: "message_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "channel", description: "SMS | EMAIL | WHATSAPP (future)", type: "ENUM", req: "Y" },
    { field: "tenant_id", description: "Recipient tenant", type: "UUID / FK", req: "N" },
    { field: "recipient_address", description: "Phone number or email address", type: "VARCHAR(100)", req: "Y" },
    { field: "template_id", description: "Template used (FK)", type: "UUID / FK", req: "N" },
    { field: "subject", description: "Email subject (null for SMS)", type: "VARCHAR(200)", req: "N" },
    { field: "body_text", description: "Plain text message content", type: "TEXT", req: "Y" },
    { field: "sent_at", description: "Timestamp message was dispatched", type: "TIMESTAMP", req: "Y" },
    { field: "delivery_status", description: "SENT | DELIVERED | FAILED | BOUNCED | PENDING", type: "ENUM", req: "Y" },
    { field: "gateway_message_id", description: "Provider's message ID for tracking", type: "VARCHAR(60)", req: "N" },
    { field: "triggered_by", description: "SYSTEM_AUTO | STAFF (FK to sender)", type: "VARCHAR(60)", req: "Y" },
    { field: "related_bill_id", description: "Bill the message relates to (optional)", type: "UUID / FK", req: "N" },
];

const templateFields = [
    { field: "template_id", description: "UUID", type: "UUID", req: "Y" },
    { field: "name", description: "Template name (e.g. 'Monthly Rent Reminder')", type: "VARCHAR(100)", req: "Y" },
    { field: "channel", description: "SMS | EMAIL | BOTH", type: "ENUM", req: "Y" },
    { field: "trigger_event", description: "BILL_GENERATED | PAYMENT_RECEIVED | RENT_DUE | OVERDUE | LEASE_EXPIRY | VACATE_NOTICE | CUSTOM", type: "ENUM", req: "Y" },
    { field: "body_template", description: "Template body with {{placeholders}}", type: "TEXT", req: "Y" },
    { field: "is_active", description: "Whether template is enabled", type: "BOOLEAN", req: "Y" },
];

const gateways = [
    { name: "Safaricom Business", type: "SMS", color: "#00d4aa" },
    { name: "Airtel Business", type: "SMS", color: "#0099ff" },
    { name: "Africa's Talking", type: "SMS", color: "#8b5cf6" },
    { name: "SendGrid", type: "Email", color: "#f59e0b" },
    { name: "Mailgun", type: "Email", color: "#ec4899" },
    { name: "AWS SES", type: "Email", color: "#06b6d4" },
    { name: "Postmark", type: "Email", color: "#10b981" },
];

export default function CommunicationsModule() {
    return (
        <PageWrapper>
            <PageHeader
                section="Section 7 · Communications Module"
                title="Communications Module"
                description="OhmSpace PMS sends transactional and bulk communications via SMS and Email. All outbound messages are logged for audit, delivery tracking, and tenant relationship management."
            />

            <SectionCard title="Supported Gateways & Providers">
                <div className="flex flex-wrap gap-2">
                    {gateways.map(g => (
                        <div key={g.name} className="flex items-center gap-2 rounded-lg border border-[#1a2540] bg-[#080d1a] px-3 py-2">
                            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: g.color }} />
                            <span className="text-white text-[12px] font-medium">{g.name}</span>
                            <span className="text-[10px] font-mono" style={{ color: g.color }}>{g.type}</span>
                        </div>
                    ))}
                </div>
            </SectionCard>

            <SectionCard title="7.1 SMS Configuration">
                <FieldTable fields={smsConfigFields} />
            </SectionCard>

            <SectionCard title="7.2 Email Configuration">
                <FieldTable fields={emailConfigFields} />
            </SectionCard>

            <SectionCard title="7.3 Message Log">
                <FieldTable fields={messageLogFields} />
            </SectionCard>

            <SectionCard title="7.4 Message Templates">
                <div className="mb-4 rounded-xl border border-[#8b5cf6]/20 bg-[#8b5cf6]/5 p-4 text-[#8b5cf6] text-[13px]">
                    Templates support <span className="font-mono">{"{{placeholders}}"}</span> for dynamic content — e.g. <span className="font-mono">{"{{tenant_name}}"}</span>, <span className="font-mono">{"{{amount_due}}"}</span>, <span className="font-mono">{"{{due_date}}"}</span>.
                </div>
                <FieldTable fields={templateFields} />
            </SectionCard>
        </PageWrapper>
    );
}
