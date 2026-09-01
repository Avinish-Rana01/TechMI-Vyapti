import { useState } from 'react';
import { Search, Eye, CheckCircle, Truck, ExternalLink } from 'lucide-react';
import './WorkOrdersTable.css';

const SAMPLE_ORDERS = [
  {
    id: 'WO-99420',
    vendor: 'Apex Logistics Global',
    poNumber: 'PO-2026-8812',
    dock: 'DOCK-A02 // NORTH',
    items: '45 SKUs / 1,200 Pcs',
    asnStatus: 'RECEIVED',
    tagStatus: 'VERIFIED',
    asnType: 'received',
    tagType: 'verified',
    date: '2026-09-01',
  },
  {
    id: 'WO-99421',
    vendor: 'Starlight Manufacturing Ltd',
    poNumber: 'PO-2026-8815',
    dock: 'DOCK-B04 // EAST',
    items: '12 SKUs / 450 Pcs',
    asnStatus: 'PENDING ACK',
    tagStatus: 'PENDING ACK',
    asnType: 'pending',
    tagType: 'pending',
    date: '2026-09-01',
  },
  {
    id: 'WO-99422',
    vendor: 'Nordic Supply Chain Partners',
    poNumber: 'PO-2026-8819',
    dock: 'DOCK-A01 // INBOUND',
    items: '88 SKUs / 3,400 Pcs',
    asnStatus: 'IN TRANSIT',
    tagStatus: 'VERIFIED',
    asnType: 'transit',
    tagType: 'verified',
    date: '2026-09-01',
  },
  {
    id: 'WO-99423',
    vendor: 'OmniPack Industrial Solutions',
    poNumber: 'PO-2026-8824',
    dock: 'DOCK-C02 // BULK',
    items: '20 SKUs / 800 Pcs',
    asnStatus: 'VERIFIED',
    tagStatus: 'VERIFIED',
    asnType: 'verified',
    tagType: 'verified',
    date: '2026-08-31',
  },
  {
    id: 'WO-99424',
    vendor: 'Titan Cargo Freight Co.',
    poNumber: 'PO-2026-8830',
    dock: 'DOCK-B01 // EXPRESS',
    items: '6 SKUs / 150 Pcs',
    asnStatus: 'IN TRANSIT',
    tagStatus: 'PENDING ACK',
    asnType: 'transit',
    tagType: 'pending',
    date: '2026-08-31',
  },
];

export default function WorkOrdersTable() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredOrders = SAMPLE_ORDERS.filter((order) => {
    const matchesSearch =
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.vendor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.poNumber.toLowerCase().includes(searchTerm.toLowerCase());

    if (statusFilter === 'ALL') return matchesSearch;
    if (statusFilter === 'PENDING')
      return matchesSearch && (order.tagStatus.includes('PENDING') || order.asnStatus.includes('PENDING'));
    if (statusFilter === 'TRANSIT')
      return matchesSearch && order.asnStatus === 'IN TRANSIT';
    if (statusFilter === 'VERIFIED')
      return matchesSearch && order.tagStatus === 'VERIFIED';

    return matchesSearch;
  });

  return (
    <div className="vms-table-container">
      {/* Table Toolbar */}
      <div className="vms-table-toolbar">
        <div className="vms-table-search">
          <Search size={15} className="vms-table-search__icon" />
          <input
            type="text"
            className="vms-table-search__input"
            placeholder="Search by Work Order #, Vendor, or PO..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter Pills */}
        <div className="vms-table-filters">
          <button
            className={`vms-filter-btn ${statusFilter === 'ALL' ? 'vms-filter-btn--active' : ''}`}
            onClick={() => setStatusFilter('ALL')}
          >
            ALL ORDERS ({SAMPLE_ORDERS.length})
          </button>
          <button
            className={`vms-filter-btn ${statusFilter === 'PENDING' ? 'vms-filter-btn--active' : ''}`}
            onClick={() => setStatusFilter('PENDING')}
          >
            PENDING ACK
          </button>
          <button
            className={`vms-filter-btn ${statusFilter === 'TRANSIT' ? 'vms-filter-btn--active' : ''}`}
            onClick={() => setStatusFilter('TRANSIT')}
          >
            IN TRANSIT
          </button>
          <button
            className={`vms-filter-btn ${statusFilter === 'VERIFIED' ? 'vms-filter-btn--active' : ''}`}
            onClick={() => setStatusFilter('VERIFIED')}
          >
            VERIFIED
          </button>
        </div>
      </div>

      {/* Table Area */}
      <div className="vms-table-responsive">
        <table className="vms-data-table">
          <thead>
            <tr>
              <th>Work Order #</th>
              <th>Vendor Name</th>
              <th>PO Reference</th>
              <th>Dock Station</th>
              <th>Quantity / SKUs</th>
              <th>ASN Status</th>
              <th>Tag Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length > 0 ? (
              filteredOrders.map((row) => (
                <tr key={row.id}>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--color-ink)' }}>
                    {row.id}
                  </td>
                  <td style={{ fontWeight: 600 }}>{row.vendor}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-graphite)' }}>
                    {row.poNumber}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-mute)' }}>
                    {row.dock}
                  </td>
                  <td>{row.items}</td>
                  <td>
                    <span className={`vms-tag vms-tag--${row.asnType}`}>
                      {row.asnStatus}
                    </span>
                  </td>
                  <td>
                    <span className={`vms-tag vms-tag--${row.tagType}`}>
                      {row.tagStatus}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="vms-table-action-btn" title="View Work Order">
                      <Eye size={13} />
                      <span>Details</span>
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-mute)' }}>
                  No matching work orders found for "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
