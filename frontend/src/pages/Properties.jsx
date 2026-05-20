import React, { useState } from 'react'
import {
    Building2, MapPin, Home, Layers, Zap, Droplets, Wifi, Trash2,
    Plus, Eye, Edit2, Search, X, ChevronRight, ChevronDown,
    CheckCircle2, AlertCircle, MoreHorizontal, Filter,
    TrendingUp, DollarSign, Calendar, Ruler, Activity, Settings2
} from 'lucide-react'
import { PageWrapper, InfoCard, Badge, SectionCard } from '../components/UI'

// ─── Data ────────────────────────────────────────────────────────────────────
const PROPERTIES = [
    { id: 'P001', name: 'Westlands Heights', code: 'WH', type: 'MULTI_UNIT', address: 'Westlands Road, Westlands', county: 'Nairobi', sub_county: 'Westlands', units: 48, floors: 6, occupied: 44, status: 'ACTIVE', monthly_rent: 'KES 2,400,000', year_built: 2018, valuation: 'KES 420M', owner: 'Apex Properties Ltd', mgmt_fee: 8, currency: 'KES', lat: '1.2673', lng: '36.8082' },
    { id: 'P002', name: 'Kileleshwa Towers', code: 'KT', type: 'COMMERCIAL', address: 'Kileleshwa Off Waiyaki Way', county: 'Nairobi', sub_county: 'Kileleshwa', units: 24, floors: 4, occupied: 20, status: 'ACTIVE', monthly_rent: 'KES 3,100,000', year_built: 2015, valuation: 'KES 310M', owner: 'City Investments Ltd', mgmt_fee: 10, currency: 'KES', lat: '1.2735', lng: '36.7778' },
    { id: 'P003', name: 'Lavington Court', code: 'LC', type: 'MULTI_UNIT', address: 'James Gichuru Road, Lavington', county: 'Nairobi', sub_county: 'Lavington', units: 12, floors: 3, occupied: 12, status: 'ACTIVE', monthly_rent: 'KES 780,000', year_built: 2012, valuation: 'KES 95M', owner: 'James Kariuki', mgmt_fee: 7, currency: 'KES', lat: '1.2862', lng: '36.7691' },
    { id: 'P004', name: 'Mombasa Road Plaza', code: 'MRP', type: 'MIXED_USE', address: 'Mombasa Road, Enterprise Area', county: 'Nairobi', sub_county: 'Embakasi', units: 32, floors: 5, occupied: 28, status: 'ACTIVE', monthly_rent: 'KES 1,800,000', year_built: 2020, valuation: 'KES 280M', owner: 'MRP Holdings Ltd', mgmt_fee: 9, currency: 'KES', lat: '1.3210', lng: '36.8780' },
    { id: 'P005', name: 'Karen Bungalow', code: 'KB', type: 'SINGLE_UNIT', address: 'Karen Road, Karen', county: 'Nairobi', sub_county: 'Karen', units: 1, floors: 1, occupied: 1, status: 'ACTIVE', monthly_rent: 'KES 180,000', year_built: 2005, valuation: 'KES 75M', owner: 'Sarah Kimani', mgmt_fee: 5, currency: 'KES', lat: '1.3624', lng: '36.7108' },
    { id: 'P006', name: 'Nyali Beach Apts', code: 'NBA', type: 'MULTI_UNIT', address: 'Links Road, Nyali', county: 'Mombasa', sub_county: 'Nyali', units: 20, floors: 4, occupied: 14, status: 'UNDER_RENOVATION', monthly_rent: 'KES 560,000', year_built: 2017, valuation: 'KES 140M', owner: 'Coast Realty Ltd', mgmt_fee: 8, currency: 'KES', lat: '4.0614', lng: '39.7205' },
]

const UNITS_BY_PROP = {
    P001: [
        { unit: 'A-101', floor: 1, type: '2BR', size: 85, rent: 45000, deposit: 90000, status: 'OCCUPIED', tenant: 'James Mwangi', meter: 'KP-00321', amenities: ['Parking', 'Balcony'] },
        { unit: 'A-102', floor: 1, type: '1BR', size: 55, rent: 28000, deposit: 56000, status: 'VACANT', tenant: '—', meter: 'KP-00322', amenities: ['Balcony'] },
        { unit: 'A-103', floor: 1, type: 'STUDIO', size: 38, rent: 18000, deposit: 36000, status: 'OCCUPIED', tenant: 'Grace Njeri', meter: 'KP-00323', amenities: [] },
        { unit: 'B-201', floor: 2, type: '3BR', size: 120, rent: 75000, deposit: 150000, status: 'OCCUPIED', tenant: 'Peter Otieno', meter: 'KP-00401', amenities: ['Parking', 'Balcony', 'DSQ'] },
        { unit: 'B-202', floor: 2, type: '2BR', size: 85, rent: 45000, deposit: 90000, status: 'RESERVED', tenant: 'Pending', meter: 'KP-00402', amenities: ['Balcony'] },
        { unit: 'C-301', floor: 3, type: '2BR', size: 88, rent: 47000, deposit: 94000, status: 'OCCUPIED', tenant: 'Fatuma Hassan', meter: 'KP-00501', amenities: ['Parking'] },
        { unit: 'C-302', floor: 3, type: '1BR', size: 57, rent: 29000, deposit: 58000, status: 'UNDER_MAINTENANCE', tenant: '—', meter: 'KP-00502', amenities: [] },
        { unit: 'PH-01', floor: 6, type: 'PENTHOUSE', size: 250, rent: 220000, deposit: 440000, status: 'OCCUPIED', tenant: 'Sarah Wanjiku', meter: 'KP-00901', amenities: ['Parking', 'Balcony', 'DSQ', 'Pool Access'] },
    ]
}

const UTILITIES = [
    { id: 'U1', type: 'ELECTRICITY', provider: 'Kenya Power', mode: 'METER_READING', rate: 25, per: 'unit', recurrence: 'MONTHLY', account: '001-234-5678', auto_invoice: true },
    { id: 'U2', type: 'WATER', provider: 'Nairobi Water', mode: 'FIXED', rate: 3500, per: 'month', recurrence: 'MONTHLY', account: 'NW-88821', auto_invoice: true },
    { id: 'U3', type: 'WIFI', provider: 'Safaricom Fibre', mode: 'FIXED', rate: 2500, per: 'month', recurrence: 'MONTHLY', account: 'SAF-F-99012', auto_invoice: true },
    { id: 'U4', type: 'GARBAGE', provider: 'Nairobi City County', mode: 'FIXED', rate: 500, per: 'month', recurrence: 'MONTHLY', account: 'NCC-4421', auto_invoice: false },
    { id: 'U5', type: 'SERVICE_CHARGE', provider: 'OhmSpace', mode: 'FIXED', rate: 2000, per: 'month', recurrence: 'MONTHLY', account: 'Internal', auto_invoice: true },
]

const METER_READINGS = [
    { unit: 'A-101', prev: 1240, curr: 1318, consumed: 78, rate: 25, amount: 1950, date: '2025-05-01', by: 'John Waweru', photo: true },
    { unit: 'A-103', prev: 880, curr: 941, consumed: 61, rate: 25, amount: 1525, date: '2025-05-01', by: 'John Waweru', photo: true },
    { unit: 'B-201', prev: 2100, curr: 2189, consumed: 89, rate: 25, amount: 2225, date: '2025-05-01', by: 'System (IoT)', photo: false },
    { unit: 'B-202', prev: 1540, curr: 1610, consumed: 70, rate: 25, amount: 1750, date: '2025-05-01', by: 'John Waweru', photo: true },
    { unit: 'C-301', prev: 990, curr: 1062, consumed: 72, rate: 25, amount: 1800, date: '2025-05-01', by: 'John Waweru', photo: true },
    { unit: 'PH-01', prev: 3200, curr: 3345, consumed: 145, rate: 25, amount: 3625, date: '2025-05-01', by: 'System (IoT)', photo: false },
]

// ─── Sub‑components ──────────────────────────────────────────────────────────
const typeColor = { MULTI_UNIT: 'teal', COMMERCIAL: 'navy', SINGLE_UNIT: 'gold', MIXED_USE: 'gray' }
const unitStatus = { OCCUPIED: 'bg-emerald-100 text-emerald-700', VACANT: 'bg-slate-100 text-slate-500', RESERVED: 'bg-amber-100 text-amber-700', UNDER_MAINTENANCE: 'bg-red-100 text-red-600' }
const utilIcon = { ELECTRICITY: Zap, WATER: Droplets, WIFI: Wifi, GARBAGE: Trash2, SERVICE_CHARGE: Settings2 }
const utilColor = { ELECTRICITY: 'text-amber-500 bg-amber-50', WATER: 'text-blue-500 bg-blue-50', WIFI: 'text-teal bg-teal-muted', GARBAGE: 'text-slate-500 bg-slate-100', SERVICE_CHARGE: 'text-purple-500 bg-purple-50' }

function OccupancyBar({ occupied, total }) {
    const pct = Math.round((occupied / total) * 100)
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-teal to-teal-light rounded-full transition-all" style={{ width: `${pct}%` }} />
            </div>
            <span className="text-[10px] font-semibold text-slate-500 w-8 text-right">{pct}%</span>
        </div>
    )
}

function StatusPill({ status }) {
    const map = {
        ACTIVE: 'bg-emerald-100 text-emerald-700',
        UNDER_RENOVATION: 'bg-amber-100 text-amber-700',
        INACTIVE: 'bg-slate-100 text-slate-500',
        DISPOSED: 'bg-red-100 text-red-600',
    }
    return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${map[status] || 'bg-slate-100 text-slate-400'}`}>{status.replace('_', ' ')}</span>
}

// ─── Add Property Modal ───────────────────────────────────────────────────────
function AddPropertyModal({ onClose }) {
    const [step, setStep] = useState(1)
    const totalSteps = 3
    const steps = ['Basic Info', 'Location & Floors', 'Utilities']
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl animate-slide-up">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <div>
                        <div className="font-display font-bold text-navy text-base">Add New Property</div>
                        <div className="text-xs text-slate-400">Step {step} of {totalSteps} — {steps[step - 1]}</div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X size={16} className="text-slate-400" /></button>
                </div>
                {/* Progress */}
                <div className="px-6 py-3 bg-slate-50 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                        {steps.map((s, i) => (
                            <React.Fragment key={s}>
                                <div className={`flex items-center gap-2 text-xs font-medium ${i + 1 === step ? 'text-teal' : i + 1 < step ? 'text-emerald-600' : 'text-slate-300'}`}>
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${i + 1 === step ? 'bg-teal text-white' : i + 1 < step ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                                        {i + 1 < step ? '✓' : i + 1}
                                    </div>
                                    <span className="hidden sm:inline">{s}</span>
                                </div>
                                {i < steps.length - 1 && <div className={`flex-1 h-0.5 ${i + 1 < step ? 'bg-emerald-400' : 'bg-slate-200'}`} />}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
                {/* Body */}
                <div className="px-6 py-5 max-h-[50vh] overflow-y-auto">
                    {step === 1 && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="field-label">Property Name *</label>
                                <input className="input mt-1" placeholder="e.g. Westlands Heights" />
                            </div>
                            <div>
                                <label className="field-label">Property Code *</label>
                                <input className="input mt-1" placeholder="e.g. WH" maxLength={10} />
                            </div>
                            <div>
                                <label className="field-label">Property Type *</label>
                                <select className="select mt-1">
                                    <option value="">Select type...</option>
                                    <option>SINGLE_UNIT</option><option>MULTI_UNIT</option><option>COMMERCIAL</option><option>MIXED_USE</option>
                                </select>
                            </div>
                            <div>
                                <label className="field-label">Ownership Entity *</label>
                                <input className="input mt-1" placeholder="Legal owner name or company" />
                            </div>
                            <div>
                                <label className="field-label">Management Fee %</label>
                                <input className="input mt-1" type="number" placeholder="e.g. 8" min={0} max={30} />
                            </div>
                            <div>
                                <label className="field-label">Year Built</label>
                                <input className="input mt-1" type="number" placeholder="e.g. 2018" />
                            </div>
                            <div>
                                <label className="field-label">Current Valuation (KES)</label>
                                <input className="input mt-1" type="number" placeholder="e.g. 120000000" />
                            </div>
                            <div>
                                <label className="field-label">Status *</label>
                                <select className="select mt-1">
                                    <option>ACTIVE</option><option>INACTIVE</option><option>UNDER_RENOVATION</option>
                                </select>
                            </div>
                        </div>
                    )}
                    {step === 2 && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="field-label">Street Address *</label>
                                <input className="input mt-1" placeholder="e.g. Westlands Road, Westlands" />
                            </div>
                            <div>
                                <label className="field-label">County *</label>
                                <select className="select mt-1">
                                    <option>Nairobi</option><option>Mombasa</option><option>Kisumu</option><option>Nakuru</option><option>Eldoret</option>
                                </select>
                            </div>
                            <div>
                                <label className="field-label">Sub-County</label>
                                <input className="input mt-1" placeholder="e.g. Westlands" />
                            </div>
                            <div>
                                <label className="field-label">Latitude (GPS)</label>
                                <input className="input mt-1" placeholder="e.g. -1.2673" />
                            </div>
                            <div>
                                <label className="field-label">Longitude (GPS)</label>
                                <input className="input mt-1" placeholder="e.g. 36.8082" />
                            </div>
                            <div>
                                <label className="field-label">Number of Floors *</label>
                                <input className="input mt-1" type="number" placeholder="e.g. 6" min={1} />
                            </div>
                            <div>
                                <label className="field-label">Total Units *</label>
                                <input className="input mt-1" type="number" placeholder="e.g. 48" min={1} />
                            </div>
                        </div>
                    )}
                    {step === 3 && (
                        <div className="space-y-3">
                            <p className="text-xs text-slate-500 mb-4">Configure default utilities. You can add more or edit rates after saving the property.</p>
                            {['ELECTRICITY', 'WATER', 'WIFI', 'GARBAGE', 'SERVICE_CHARGE'].map(u => {
                                const Icon = utilIcon[u] || Zap
                                return (
                                    <div key={u} className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl">
                                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${utilColor[u] || 'bg-slate-100 text-slate-500'}`}>
                                            <Icon size={15} />
                                        </div>
                                        <div className="flex-1 grid grid-cols-3 gap-2">
                                            <div>
                                                <div className="text-[10px] text-slate-400 mb-0.5">Type</div>
                                                <div className="text-xs font-semibold text-navy">{u.replace('_', ' ')}</div>
                                            </div>
                                            <div>
                                                <div className="text-[10px] text-slate-400 mb-0.5">Mode</div>
                                                <select className="text-xs border border-slate-200 rounded-lg px-2 py-1 w-full outline-none text-navy">
                                                    <option>FIXED</option><option>METER_READING</option><option>RATIO</option>
                                                </select>
                                            </div>
                                            <div>
                                                <div className="text-[10px] text-slate-400 mb-0.5">Amount (KES)</div>
                                                <input className="text-xs border border-slate-200 rounded-lg px-2 py-1 w-full outline-none text-navy" placeholder="0" type="number" />
                                            </div>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </div>
                {/* Footer */}
                <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
                    <button onClick={() => step > 1 ? setStep(s => s - 1) : onClose()} className="btn-secondary">
                        {step === 1 ? 'Cancel' : 'Back'}
                    </button>
                    <button onClick={() => step < totalSteps ? setStep(s => s + 1) : onClose()} className="btn-primary">
                        {step === totalSteps ? 'Save Property' : 'Next Step'}
                    </button>
                </div>
            </div>
        </div>
    )
}

// ─── Add Unit Modal ────────────────────────────────────────────────────────────
function AddUnitModal({ property, onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-slide-up">
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                    <div>
                        <div className="font-display font-bold text-navy text-base">Add Unit</div>
                        <div className="text-xs text-slate-400">{property?.name}</div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X size={16} className="text-slate-400" /></button>
                </div>
                <div className="px-6 py-5 grid grid-cols-2 gap-4">
                    <div>
                        <label className="field-label">Floor Number *</label>
                        <input className="input mt-1" type="number" placeholder="e.g. 1 (0=Ground, -1=Basement)" />
                    </div>
                    <div>
                        <label className="field-label">Unit Number *</label>
                        <input className="input mt-1" placeholder="e.g. A-101" />
                    </div>
                    <div>
                        <label className="field-label">Unit Type *</label>
                        <select className="select mt-1">
                            <option>STUDIO</option><option>1BR</option><option>2BR</option><option>3BR</option>
                            <option>PENTHOUSE</option><option>OFFICE</option><option>SHOP</option><option>GODOWN</option>
                        </select>
                    </div>
                    <div>
                        <label className="field-label">Size (sq ft)</label>
                        <input className="input mt-1" type="number" placeholder="e.g. 85" />
                    </div>
                    <div>
                        <label className="field-label">Monthly Rent (KES) *</label>
                        <input className="input mt-1" type="number" placeholder="e.g. 45000" />
                    </div>
                    <div>
                        <label className="field-label">Deposit Multiplier</label>
                        <input className="input mt-1" type="number" placeholder="e.g. 2" step="0.5" />
                    </div>
                    <div>
                        <label className="field-label">Meter Number</label>
                        <input className="input mt-1" placeholder="e.g. KP-00321" />
                    </div>
                    <div>
                        <label className="field-label">Initial Status</label>
                        <select className="select mt-1">
                            <option>VACANT</option><option>OCCUPIED</option><option>RESERVED</option><option>UNDER_MAINTENANCE</option>
                        </select>
                    </div>
                    <div className="col-span-2">
                        <label className="field-label">Amenities</label>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {['Parking', 'Balcony', 'DSQ', 'Pool Access', 'Ensuite', 'Garden'].map(a => (
                                <label key={a} className="flex items-center gap-1.5 cursor-pointer">
                                    <input type="checkbox" className="accent-teal" />
                                    <span className="text-xs text-navy">{a}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl">
                    <button onClick={onClose} className="btn-secondary">Cancel</button>
                    <button onClick={onClose} className="btn-primary">Save Unit</button>
                </div>
            </div>
        </div>
    )
}

// ─── Property Detail Panel ────────────────────────────────────────────────────
function PropertyDetail({ property, onClose }) {
    const [tab, setTab] = useState('overview')
    const [showAddUnit, setShowAddUnit] = useState(false)
    const units = UNITS_BY_PROP[property.id] || []
    const tabs = ['overview', 'units', 'utilities', 'meters', 'financials']

    const occupiedCount = units.filter(u => u.status === 'OCCUPIED').length
    const vacantCount = units.filter(u => u.status === 'VACANT').length

    return (
        <>
            {showAddUnit && <AddUnitModal property={property} onClose={() => setShowAddUnit(false)} />}
            <div className="fixed inset-0 z-40 flex items-start justify-end p-4 bg-black/30 backdrop-blur-sm" onClick={onClose}>
                <div className="bg-white rounded-2xl w-full max-w-3xl h-[calc(100vh-2rem)] flex flex-col shadow-2xl animate-slide-in-right" onClick={e => e.stopPropagation()}>

                    {/* Header */}
                    <div className="flex items-start justify-between px-6 py-5 border-b border-slate-100 flex-shrink-0">
                        <div className="flex items-start gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-navy flex items-center justify-center flex-shrink-0">
                                <Building2 size={22} className="text-teal-light" />
                            </div>
                            <div>
                                <div className="font-display font-bold text-navy text-lg leading-tight">{property.name}</div>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="font-mono text-xs text-slate-400">{property.code}</span>
                                    <span className="text-slate-200">·</span>
                                    <Badge variant={typeColor[property.type] || 'gray'}>{property.type.replace('_', ' ')}</Badge>
                                    <StatusPill status={property.status} />
                                </div>
                                <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
                                    <MapPin size={11} /> {property.address}, {property.county}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <button className="btn-secondary text-xs flex items-center gap-1"><Edit2 size={12} /> Edit</button>
                            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-xl"><X size={16} className="text-slate-400" /></button>
                        </div>
                    </div>

                    {/* Quick stats */}
                    <div className="grid grid-cols-4 border-b border-slate-100 flex-shrink-0">
                        {[
                            { label: 'Total Units', value: property.units },
                            { label: 'Occupied', value: units.length ? occupiedCount : property.occupied, color: 'text-emerald-600' },
                            { label: 'Vacant', value: units.length ? vacantCount : property.units - property.occupied, color: 'text-amber-500' },
                            { label: 'Occupancy', value: `${Math.round((property.occupied / property.units) * 100)}%`, color: 'text-teal' },
                        ].map(s => (
                            <div key={s.label} className="px-4 py-3 border-r border-slate-100 last:border-0 text-center">
                                <div className={`text-xl font-display font-bold ${s.color || 'text-navy'}`}>{s.value}</div>
                                <div className="text-[10px] text-slate-400 font-medium uppercase tracking-wide">{s.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-slate-100 px-6 flex-shrink-0 overflow-x-auto">
                        {tabs.map(t => (
                            <button key={t} onClick={() => setTab(t)}
                                className={`px-3 py-3 text-xs font-semibold uppercase tracking-wider border-b-2 transition-colors whitespace-nowrap ${tab === t ? 'border-teal text-teal' : 'border-transparent text-slate-400 hover:text-navy'}`}>
                                {t}
                            </button>
                        ))}
                    </div>

                    {/* Tab content */}
                    <div className="flex-1 overflow-y-auto px-6 py-5">

                        {/* OVERVIEW TAB */}
                        {tab === 'overview' && (
                            <div className="space-y-5">
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { label: 'Ownership Entity', value: property.owner },
                                        { label: 'Management Fee', value: `${property.mgmt_fee}%` },
                                        { label: 'Year Built', value: property.year_built },
                                        { label: 'Current Valuation', value: property.valuation },
                                        { label: 'Floors', value: property.floors },
                                        { label: 'Currency', value: property.currency },
                                        { label: 'Monthly Rent', value: property.monthly_rent },
                                        { label: 'GPS Coordinates', value: `${property.lat}, ${property.lng}` },
                                    ].map(f => (
                                        <div key={f.label} className="field-row">
                                            <span className="field-label">{f.label}</span>
                                            <span className="field-value">{f.value}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
                                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Occupancy Breakdown</div>
                                    <OccupancyBar occupied={property.occupied} total={property.units} />
                                    <div className="flex gap-4 mt-3 text-[10px] font-semibold">
                                        <span className="text-emerald-600">● {property.occupied} Occupied</span>
                                        <span className="text-amber-500">● {property.units - property.occupied} Vacant</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* UNITS TAB */}
                        {tab === 'units' && (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between mb-1">
                                    <div className="text-xs text-slate-400">{units.length} units registered</div>
                                    <button onClick={() => setShowAddUnit(true)} className="btn-primary text-xs flex items-center gap-1 py-1.5 px-3"><Plus size={12} /> Add Unit</button>
                                </div>
                                {units.map(u => (
                                    <div key={u.unit} className="flex items-center justify-between p-3 border border-slate-100 rounded-xl hover:border-teal/30 hover:bg-slate-50/50 transition-all group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-navy/5 flex flex-col items-center justify-center flex-shrink-0">
                                                <div className="text-[10px] font-bold text-navy leading-none">{u.unit.split('-')[0]}</div>
                                                <div className="text-[9px] text-slate-400">{u.unit.split('-')[1]}</div>
                                            </div>
                                            <div>
                                                <div className="text-sm font-semibold text-navy">{u.unit}</div>
                                                <div className="text-xs text-slate-400">Floor {u.floor} · {u.type} · {u.size} sqft</div>
                                                {u.amenities.length > 0 && (
                                                    <div className="flex gap-1 mt-0.5">
                                                        {u.amenities.map(a => <span key={a} className="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded-md">{a}</span>)}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="text-right flex items-center gap-4">
                                            <div>
                                                <div className="text-sm font-bold text-navy">KES {u.rent.toLocaleString()}</div>
                                                <div className="text-[10px] text-slate-400">Deposit: KES {u.deposit.toLocaleString()}</div>
                                                <div className="text-[10px] font-mono text-slate-400">Meter: {u.meter}</div>
                                            </div>
                                            <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${unitStatus[u.status] || 'bg-slate-100 text-slate-400'}`}>{u.status.replace('_', ' ')}</span>
                                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                                <button className="p-1 hover:bg-slate-100 rounded-lg"><Edit2 size={12} className="text-slate-400" /></button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {units.length === 0 && (
                                    <div className="text-center py-12 text-slate-400 text-sm">No units registered yet. <button onClick={() => setShowAddUnit(true)} className="text-teal font-semibold hover:underline">Add the first unit</button></div>
                                )}
                            </div>
                        )}

                        {/* UTILITIES TAB */}
                        {tab === 'utilities' && (
                            <div className="space-y-3">
                                {UTILITIES.map(u => {
                                    const Icon = utilIcon[u.type] || Zap
                                    return (
                                        <div key={u.id} className="flex items-center gap-4 p-4 border border-slate-100 rounded-xl hover:border-teal/20 transition-colors">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${utilColor[u.type] || 'bg-slate-100 text-slate-500'}`}>
                                                <Icon size={18} />
                                            </div>
                                            <div className="flex-1 grid grid-cols-4 gap-3">
                                                <div className="col-span-1">
                                                    <div className="text-xs font-bold text-navy">{u.type.replace('_', ' ')}</div>
                                                    <div className="text-[10px] text-slate-400">{u.provider}</div>
                                                </div>
                                                <div>
                                                    <div className="field-label">Mode</div>
                                                    <div className="text-xs font-medium text-navy">{u.mode.replace('_', ' ')}</div>
                                                </div>
                                                <div>
                                                    <div className="field-label">Rate</div>
                                                    <div className="text-xs font-semibold text-teal">KES {u.rate.toLocaleString()} /{u.per}</div>
                                                </div>
                                                <div>
                                                    <div className="field-label">Account Ref</div>
                                                    <div className="text-[10px] font-mono text-slate-500">{u.account}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 flex-shrink-0">
                                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${u.auto_invoice ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                                    {u.auto_invoice ? '● Auto Invoice' : '○ Manual'}
                                                </span>
                                                <button className="p-1.5 hover:bg-slate-100 rounded-lg"><Edit2 size={12} className="text-slate-400" /></button>
                                            </div>
                                        </div>
                                    )
                                })}
                                <button className="w-full flex items-center justify-center gap-2 p-3 border border-dashed border-teal/30 rounded-xl text-xs font-semibold text-teal hover:bg-teal-muted transition-colors">
                                    <Plus size={13} /> Add Utility Configuration
                                </button>
                            </div>
                        )}

                        {/* METERS TAB */}
                        {tab === 'meters' && (
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="text-xs text-slate-400">Last captured: 1 May 2025</div>
                                    <button className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1"><Plus size={12} /> New Reading</button>
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-xs">
                                        <thead>
                                            <tr className="border-b border-slate-100">
                                                {['Unit', 'Previous', 'Current', 'Consumed', 'Rate', 'Amount', 'Date', 'By', 'Photo'].map(h => (
                                                    <th key={h} className="text-left py-2 px-2 font-semibold text-slate-400 uppercase tracking-wider text-[10px] whitespace-nowrap">{h}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {METER_READINGS.map((r, i) => (
                                                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                                                    <td className="py-2.5 px-2 font-mono font-semibold text-navy">{r.unit}</td>
                                                    <td className="py-2.5 px-2 text-slate-500">{r.prev}</td>
                                                    <td className="py-2.5 px-2 text-slate-500">{r.curr}</td>
                                                    <td className="py-2.5 px-2 font-semibold text-navy">{r.consumed} kWh</td>
                                                    <td className="py-2.5 px-2 text-slate-500">KES {r.rate}</td>
                                                    <td className="py-2.5 px-2 font-semibold text-teal">KES {r.amount.toLocaleString()}</td>
                                                    <td className="py-2.5 px-2 text-slate-400">{r.date}</td>
                                                    <td className="py-2.5 px-2 text-slate-400">{r.by}</td>
                                                    <td className="py-2.5 px-2">{r.photo ? <CheckCircle2 size={13} className="text-emerald-500" /> : <span className="text-slate-300">—</span>}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        )}

                        {/* FINANCIALS TAB */}
                        {tab === 'financials' && (
                            <div className="space-y-4">
                                <div className="grid grid-cols-2 gap-4">
                                    {[
                                        { label: 'Expected Monthly Revenue', value: property.monthly_rent, color: 'text-teal' },
                                        { label: 'YTD Revenue', value: 'KES 24,800,000', color: 'text-emerald-600' },
                                        { label: 'Outstanding Arrears', value: 'KES 340,000', color: 'text-red-500' },
                                        { label: 'Deposit Held', value: 'KES 4,320,000', color: 'text-navy' },
                                    ].map(f => (
                                        <div key={f.label} className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                            <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">{f.label}</div>
                                            <div className={`text-xl font-display font-bold mt-1 ${f.color}`}>{f.value}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Payment Method Split (This Month)</div>
                                    {[
                                        { method: 'M-Pesa', pct: 68, amount: 'KES 1,632,000', color: 'bg-teal' },
                                        { method: 'Bank Transfer', pct: 24, amount: 'KES 576,000', color: 'bg-navy' },
                                        { method: 'Cash', pct: 8, amount: 'KES 192,000', color: 'bg-gold' },
                                    ].map(m => (
                                        <div key={m.method} className="flex items-center gap-3 mb-2">
                                            <div className="text-xs text-slate-500 w-24">{m.method}</div>
                                            <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                                                <div className={`h-full ${m.color} rounded-full`} style={{ width: `${m.pct}%` }} />
                                            </div>
                                            <div className="text-xs font-semibold text-navy w-28 text-right">{m.amount}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Properties() {
    const [showAdd, setShowAdd] = useState(false)
    const [selected, setSelected] = useState(null)
    const [search, setSearch] = useState('')
    const [filterType, setFilterType] = useState('ALL')
    const [viewMode, setViewMode] = useState('table') // table | grid

    const filtered = PROPERTIES.filter(p => {
        const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.code.toLowerCase().includes(search.toLowerCase()) || p.county.toLowerCase().includes(search.toLowerCase())
        const matchType = filterType === 'ALL' || p.type === filterType
        return matchSearch && matchType
    })

    const totalUnits = PROPERTIES.reduce((s, p) => s + p.units, 0)
    const totalOccupied = PROPERTIES.reduce((s, p) => s + p.occupied, 0)

    return (
        <>
            {showAdd && <AddPropertyModal onClose={() => setShowAdd(false)} />}
            {selected && <PropertyDetail property={selected} onClose={() => setSelected(null)} />}

            <div className="space-y-6">
                <PageWrapper
                    tag="Section 3 — Property Module"
                    title="Property Registry"
                    subtitle="Manage all real estate assets, floors, units, utility configurations, and financial performance across your portfolio."
                    actions={
                        <button onClick={() => setShowAdd(true)} className="btn-primary flex items-center gap-2">
                            <Plus size={14} /> Add Property
                        </button>
                    }
                />

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <InfoCard icon={Building2} label="Total Properties" value={PROPERTIES.length} color="navy" />
                    <InfoCard icon={Home} label="Total Units" value={totalUnits} color="teal" />
                    <InfoCard icon={Layers} label="Occupied" value={totalOccupied} sub={`${Math.round((totalOccupied / totalUnits) * 100)}% occupancy`} color="green" />
                    <InfoCard icon={MapPin} label="Counties Active" value="3" sub="Nairobi · Mombasa · Kisumu" color="gold" />
                </div>

                {/* Toolbar */}
                <SectionCard noPad>
                    <div className="flex flex-wrap items-center gap-3 px-5 py-3.5 border-b border-slate-100">
                        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 flex-1 min-w-[160px] max-w-xs">
                            <Search size={13} className="text-slate-400" />
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search properties..." className="text-xs bg-transparent outline-none text-navy placeholder-slate-400 w-full" />
                        </div>
                        <div className="flex items-center gap-1.5">
                            {['ALL', 'SINGLE_UNIT', 'MULTI_UNIT', 'COMMERCIAL', 'MIXED_USE'].map(t => (
                                <button key={t} onClick={() => setFilterType(t)}
                                    className={`text-[10px] font-semibold px-2.5 py-1.5 rounded-lg transition-colors ${filterType === t ? 'bg-navy text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200'}`}>
                                    {t.replace('_', ' ')}
                                </button>
                            ))}
                        </div>
                        <div className="flex items-center gap-1 ml-auto">
                            <button onClick={() => setViewMode('table')} className={`p-2 rounded-lg ${viewMode === 'table' ? 'bg-teal text-white' : 'text-slate-400 hover:bg-slate-100'}`}>
                                <MoreHorizontal size={14} />
                            </button>
                            <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-teal text-white' : 'text-slate-400 hover:bg-slate-100'}`}>
                                <Layers size={14} />
                            </button>
                        </div>
                    </div>

                    {/* TABLE VIEW */}
                    {viewMode === 'table' && (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-slate-100">
                                        {['Code', 'Property', 'Type', 'County', 'Floors', 'Units', 'Occupancy', 'Monthly Rent', 'Status', ''].map(h => (
                                            <th key={h} className="table-th whitespace-nowrap">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filtered.map(p => (
                                        <tr key={p.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setSelected(p)}>
                                            <td className="table-td"><span className="font-mono text-xs bg-navy/5 text-navy px-2 py-0.5 rounded-md">{p.code}</span></td>
                                            <td className="table-td"><span className="font-semibold text-navy">{p.name}</span></td>
                                            <td className="table-td"><Badge variant={typeColor[p.type] || 'gray'}>{p.type.replace('_', ' ')}</Badge></td>
                                            <td className="table-td"><span className="flex items-center gap-1 text-xs"><MapPin size={10} className="text-slate-400" />{p.county}</span></td>
                                            <td className="table-td text-center">{p.floors}</td>
                                            <td className="table-td text-center">{p.units}</td>
                                            <td className="table-td">
                                                <div className="w-24">
                                                    <div className="flex justify-between text-[10px] mb-0.5">
                                                        <span className="text-slate-400">{p.occupied}/{p.units}</span>
                                                        <span className="font-semibold text-navy">{Math.round((p.occupied / p.units) * 100)}%</span>
                                                    </div>
                                                    <OccupancyBar occupied={p.occupied} total={p.units} />
                                                </div>
                                            </td>
                                            <td className="table-td"><span className="text-xs font-semibold text-navy">{p.monthly_rent}</span></td>
                                            <td className="table-td"><StatusPill status={p.status} /></td>
                                            <td className="table-td" onClick={e => e.stopPropagation()}>
                                                <div className="flex items-center gap-1">
                                                    <button onClick={() => setSelected(p)} className="p-1.5 hover:bg-slate-100 rounded-lg" title="View"><Eye size={13} className="text-slate-400" /></button>
                                                    <button className="p-1.5 hover:bg-slate-100 rounded-lg" title="Edit"><Edit2 size={13} className="text-slate-400" /></button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                            {filtered.length === 0 && (
                                <div className="text-center py-12 text-slate-400 text-sm">No properties match your filters.</div>
                            )}
                        </div>
                    )}

                    {/* GRID VIEW */}
                    {viewMode === 'grid' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-5">
                            {filtered.map(p => (
                                <div key={p.id} onClick={() => setSelected(p)}
                                    className="border border-slate-200 rounded-2xl p-4 hover:border-teal/40 hover:shadow-card transition-all cursor-pointer group">
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center flex-shrink-0">
                                                <Building2 size={18} className="text-teal-light" />
                                            </div>
                                            <div>
                                                <div className="font-display font-bold text-navy text-sm leading-tight">{p.name}</div>
                                                <div className="font-mono text-[10px] text-slate-400">{p.code}</div>
                                            </div>
                                        </div>
                                        <StatusPill status={p.status} />
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-slate-400 mb-3">
                                        <MapPin size={11} /> {p.address}
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 mb-3 text-center">
                                        <div className="bg-slate-50 rounded-xl py-2">
                                            <div className="text-sm font-display font-bold text-navy">{p.floors}</div>
                                            <div className="text-[9px] text-slate-400 uppercase font-semibold">Floors</div>
                                        </div>
                                        <div className="bg-slate-50 rounded-xl py-2">
                                            <div className="text-sm font-display font-bold text-navy">{p.units}</div>
                                            <div className="text-[9px] text-slate-400 uppercase font-semibold">Units</div>
                                        </div>
                                        <div className="bg-teal-muted rounded-xl py-2">
                                            <div className="text-sm font-display font-bold text-teal">{Math.round((p.occupied / p.units) * 100)}%</div>
                                            <div className="text-[9px] text-teal uppercase font-semibold">Occupied</div>
                                        </div>
                                    </div>
                                    <OccupancyBar occupied={p.occupied} total={p.units} />
                                    <div className="flex items-center justify-between mt-3">
                                        <Badge variant={typeColor[p.type] || 'gray'}>{p.type.replace('_', ' ')}</Badge>
                                        <span className="text-xs font-bold text-navy">{p.monthly_rent}/mo</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </SectionCard>

                {/* Footer info */}
                <div className="text-xs text-slate-400 text-center">
                    Showing {filtered.length} of {PROPERTIES.length} properties · Click any row to view details & units
                </div>
            </div>
        </>
    )
}
