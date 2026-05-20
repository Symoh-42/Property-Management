import { PageWrapper, PageHeader, SectionCard, FieldTable } from "../components/UI";

const coreFields = [
  { field: "property_id", description: "Auto-generated unique identifier (UUID)", type: "UUID / PK", req: "Y" },
  { field: "name", description: "Human-readable property name (e.g. 'Westlands Heights')", type: "VARCHAR(150)", req: "Y" },
  { field: "property_code", description: "Short alphanumeric code for reference on invoices/SMS", type: "VARCHAR(20)", req: "Y" },
  { field: "type", description: "SINGLE_UNIT | MULTI_UNIT | COMMERCIAL | MIXED_USE", type: "ENUM", req: "Y" },
  { field: "location.address", description: "Street address", type: "TEXT", req: "Y" },
  { field: "location.county", description: "Kenyan county (e.g. Nairobi, Mombasa)", type: "VARCHAR(50)", req: "Y" },
  { field: "location.sub_county", description: "Sub-county / ward", type: "VARCHAR(60)", req: "N" },
  { field: "location.lat_lng", description: "GPS coordinates for mapping", type: "DECIMAL(9,6)", req: "N" },
  { field: "floors_count", description: "Total number of floors", type: "INT", req: "Y" },
  { field: "total_units", description: "Total lettable units across all floors", type: "INT", req: "Y" },
  { field: "year_built", description: "Construction completion year", type: "YEAR", req: "N" },
  { field: "purchase_price", description: "Acquisition cost (KES)", type: "DECIMAL(15,2)", req: "N" },
  { field: "current_valuation", description: "Latest valuation (KES) with valuation date", type: "DECIMAL(15,2)", req: "N" },
  { field: "ownership_entity", description: "Legal entity / individual owning the property", type: "VARCHAR(120)", req: "Y" },
  { field: "management_fee_pct", description: "Property management fee percentage charged to landlord", type: "DECIMAL(5,2)", req: "N" },
  { field: "default_currency", description: "KES (default) | USD for international leases", type: "ENUM", req: "Y" },
  { field: "status", description: "ACTIVE | INACTIVE | UNDER_RENOVATION | DISPOSED", type: "ENUM", req: "Y" },
  { field: "created_at / updated_at", description: "Timestamps with actor reference", type: "TIMESTAMP", req: "Y" },
];

const unitFields = [
  { field: "unit_id", description: "UUID primary key for each lettable unit", type: "UUID", req: "Y" },
  { field: "property_id", description: "FK to parent property", type: "UUID / FK", req: "Y" },
  { field: "floor_number", description: "Floor level (0 = Ground, -1 = Basement)", type: "INT", req: "Y" },
  { field: "unit_number", description: "Unit identifier (e.g. A1, 3B)", type: "VARCHAR(20)", req: "Y" },
  { field: "unit_type", description: "STUDIO | 1BR | 2BR | 3BR | PENTHOUSE | OFFICE | SHOP | GODOWN", type: "ENUM", req: "Y" },
  { field: "size_sqft", description: "Lettable area in square feet", type: "DECIMAL(8,2)", req: "N" },
  { field: "monthly_rent", description: "Base monthly rent (KES)", type: "DECIMAL(12,2)", req: "Y" },
  { field: "deposit_multiplier", description: "Deposit = rent × multiplier (typically 2)", type: "DECIMAL(3,1)", req: "Y" },
  { field: "status", description: "VACANT | OCCUPIED | RESERVED | UNDER_MAINTENANCE", type: "ENUM", req: "Y" },
  { field: "amenities", description: "JSON array: parking, balcony, ensuite, DSQ, etc.", type: "JSON", req: "N" },
  { field: "meter_number", description: "Electricity/water meter reference", type: "VARCHAR(30)", req: "N" },
];

const utilityFields = [
  { field: "utility_id", description: "UUID", type: "UUID", req: "Y" },
  { field: "property_id / unit_id", description: "Scope: property-wide or per-unit", type: "UUID / FK", req: "Y" },
  { field: "utility_type", description: "ELECTRICITY | WATER | GAS | WIFI | GARBAGE | SERVICE_CHARGE | OTHER", type: "ENUM", req: "Y" },
  { field: "billing_mode", description: "FIXED | METER_READING | RATIO (split across tenants)", type: "ENUM", req: "Y" },
  { field: "recurrence", description: "MONTHLY | QUARTERLY | ANNUAL | ONE_TIME", type: "ENUM", req: "Y" },
  { field: "amount / rate", description: "Fixed amount or per-unit rate (KES)", type: "DECIMAL(10,2)", req: "Y" },
  { field: "provider_name", description: "Kenya Power, Nairobi Water, etc.", type: "VARCHAR(80)", req: "N" },
  { field: "account_number", description: "Provider account/meter reference", type: "VARCHAR(50)", req: "N" },
  { field: "auto_invoice", description: "Auto-generate tenant invoice on due date", type: "BOOLEAN", req: "Y" },
];

const propertyTypes = ["SINGLE_UNIT", "MULTI_UNIT", "COMMERCIAL", "MIXED_USE"];
const unitTypes = ["STUDIO", "1BR", "2BR", "3BR", "PENTHOUSE", "OFFICE", "SHOP", "GODOWN"];
const statusValues = ["ACTIVE", "INACTIVE", "UNDER_RENOVATION", "DISPOSED"];

export default function PropertyModule() {
  return (
    <PageWrapper>
      <PageHeader
        section="Section 3 · Property Module"
        title="Property Module"
        description="The foundational registry of all real estate assets managed within the platform. Each property record anchors all downstream operations — tenancies, billing, maintenance, and reporting."
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {propertyTypes.map(t => (
          <div key={t} className="rounded-lg border border-[#00d4aa]/20 bg-[#00d4aa]/5 px-3 py-2 text-center">
            <span className="text-[#00d4aa] font-mono text-[11px]">{t}</span>
          </div>
        ))}
      </div>

      <SectionCard title="3.1 Property Core Fields">
        <FieldTable fields={coreFields} />
      </SectionCard>

      <SectionCard title="3.2 Floor & Unit Configuration">
        <div className="mb-4 flex flex-wrap gap-2">
          {unitTypes.map(t => (
            <span key={t} className="font-mono text-[11px] bg-[#0099ff]/10 text-[#0099ff] border border-[#0099ff]/20 px-2.5 py-1 rounded">
              {t}
            </span>
          ))}
        </div>
        <FieldTable fields={unitFields} />
      </SectionCard>

      <SectionCard title="Property Status Lifecycle">
        <div className="flex flex-wrap items-center gap-3">
          {statusValues.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <span className="rounded-full px-3 py-1 text-[11px] font-mono border border-[#1a2540] bg-[#080d1a] text-[#8aabb0]">{s}</span>
              {i < statusValues.length - 1 && <span className="text-[#2a4060]">→</span>}
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="3.3 Utility Bills Configuration">
        <FieldTable fields={utilityFields} />
      </SectionCard>
    </PageWrapper>
  );
}
