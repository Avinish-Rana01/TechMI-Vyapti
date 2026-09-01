import { ClipboardList, Tag, Truck, TrendingUp } from 'lucide-react';
import './VendorMetrics.css';

const metrics = [
  {
    title: 'Active Work Orders',
    value: '142',
    unit: 'Orders',
    change: '+8.4% weekly',
    badgeType: 'green',
    icon: ClipboardList,
    accentColor: '#f59e0b',
  },
  {
    title: 'Pending Tag Acks',
    value: '18',
    unit: 'Batches',
    change: 'ACTION REQUIRED',
    badgeType: 'amber',
    icon: Tag,
    accentColor: '#e11d48',
  },
  {
    title: 'Inbound ASNs Today',
    value: '24',
    unit: 'Shipments',
    change: '100% VERIFIED',
    badgeType: 'blue',
    icon: Truck,
    accentColor: '#3b82f6',
  },
  {
    title: 'On-Time Fulfillment Rate',
    value: '98.6%',
    unit: 'SLA',
    change: 'TARGET: 95.0%',
    badgeType: 'green',
    icon: TrendingUp,
    accentColor: '#10b981',
  },
];

export default function VendorMetrics() {
  return (
    <div className="vms-metrics-grid">
      {metrics.map((m, idx) => {
        const Icon = m.icon;
        return (
          <div key={idx} className="vms-metric-card">
            <span
              className="vms-metric-card__bar"
              style={{ backgroundColor: m.accentColor }}
            />
            <div>
              <div className="vms-metric-card__header">
                <span className="vms-metric-card__title">{m.title}</span>
                <div className="vms-metric-card__icon-box">
                  <Icon size={14} />
                </div>
              </div>
              <div className="vms-metric-card__value">
                {m.value}{' '}
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-mute)' }}>
                  {m.unit}
                </span>
              </div>
            </div>
            <div className="vms-metric-card__footer">
              <span className={`vms-badge--${m.badgeType}`}>{m.change}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
