import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle2, X, FileSpreadsheet } from 'lucide-react';

import VendorNavbar from '../components/VendorNavbar';
import CustomDropdown from '../../../components/CustomDropdown';
import './VendorDashboardPage.css';

// ── Mock Data ──────────────────────────────────────────────────────
const TAG_PO_LIST = [
  'PO-2026-8812',
  'PO-2026-8813',
  'PO-2026-8815',
  'PO-2026-8819',
  'PO-2026-8820',
  'PO-2026-8824',
  'PO-2026-8825',
  'PO-2026-8827',
  'PO-2026-8831',
  'PO-2026-8832',
  'PO-2026-8834',
  'PO-2026-8839',
];
// ──────────────────────────────────────────────────────────────────

export default function TagCreationPage() {
  const [selectedPO, setSelectedPO] = useState('');
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const [epcCount, setEpcCount] = useState(null);
  const fileInputRef = useRef(null);

  function handleFile(f) {
    if (!f) return;
    if (!f.name.endsWith('.csv')) {
      setError('Only .csv files are accepted. Please upload Tag_Creation_Template.csv.');
      setFile(null);
      setEpcCount(null);
      return;
    }
    setFile(f);
    setError('');
    setSuccess('');
    // Simulate parsing EPC tags from the CSV
    setEpcCount(Math.floor(100 + Math.random() * 400));
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragActive(false);
    handleFile(e.dataTransfer.files?.[0]);
  }

  function handleCreateChallan() {
    if (!selectedPO) { setError('Please select a Tag PO No before creating a Challan.'); return; }
    if (!file) { setError('Please upload the Tag Creation Template CSV.'); return; }

    const challanNo = `CHL-${Math.floor(5000 + Math.random() * 1000)}`;
    setSuccess(`Challan created successfully! Challan No: ${challanNo} for PO: ${selectedPO}`);
    setError('');
    setFile(null);
    setSelectedPO('');
  }

  function handleClear() {
    setSelectedPO('');
    setFile(null);
    setEpcCount(null);
    setSuccess('');
    setError('');
  }

  return (
    <div className="vms-page-container">
      <VendorNavbar activePage="Tag Creation" />

      <main className="vms-main-content">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

          {/* Banner */}
          <div className="vms-banner">
            <h1 className="vms-banner__title">TAG CREATION</h1>
          </div>

          {/* Alerts */}
          {success && (
            <motion.div className="vms-alert vms-alert--success" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
              <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: '1px' }} />
              <div>
                <p className="vms-alert__title">Challan Created</p>
                <p>{success}</p>
              </div>
            </motion.div>
          )}

          {error && (
            <motion.div className="vms-alert vms-alert--error" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }}>
              <div>
                <p className="vms-alert__title">Error</p>
                <p>{error}</p>
              </div>
            </motion.div>
          )}

          {/* PO Selector */}
          <div className="vms-filter-card">
            <div className="vms-field-group">
              <label className="vms-field-label" htmlFor="tag-po">Tag PO No</label>
              <CustomDropdown
                id="tag-po"
                value={selectedPO}
                onChange={(e) => { setSelectedPO(e.target.value); setError(''); setSuccess(''); }}
                options={TAG_PO_LIST.map(po => ({ label: po, value: po }))}
                placeholder="-- Select Tag PO No --"
              />
            </div>
          </div>

          {/* CSV Upload Section */}
          <div className="vms-section-header">
            <span className="vms-section-title">Tag Creation Template Upload</span>
            <div style={{ marginLeft: 'auto' }}>
              <a href="#" className="vms-confirm-btn" style={{ padding: '0.4rem 0.75rem', fontSize: '11px', height: 'auto', backgroundColor: 'var(--color-panel)', color: 'var(--color-ink)', border: '1px solid var(--color-line)' }} onClick={(e) => { e.preventDefault(); alert('Downloading Tag_Creation_Template.csv...'); }}>
                ↓ Download Template
              </a>
            </div>
          </div>

          <div
            className={`vms-upload-zone ${dragActive ? 'vms-upload-zone--active' : ''}`}
            style={{ marginBottom: '1.25rem' }}
            onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              style={{ display: 'none' }}
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
            {file ? (
              <>
                <FileSpreadsheet size={36} color="#047857" />
                <span className="vms-upload-zone__file-name">✓ {file.name}</span>
                <span className="vms-upload-zone__sub">{(file.size / 1024).toFixed(1)} KB — Click to change file</span>
              </>
            ) : (
              <>
                <Upload size={36} className="vms-upload-zone__icon" />
                <span className="vms-upload-zone__label">Drop Tag_Creation_Template.csv here</span>
                <span className="vms-upload-zone__sub">or click to browse — only .csv files accepted</span>
              </>
            )}
          </div>

          {/* EPC Grid (Appears after upload) */}
          {file && epcCount !== null && (
            <div className="vms-table-card" style={{ marginBottom: '1.25rem' }}>
              <div className="vms-table-card__header">
                <span className="vms-table-card__title">Parsed EPC Data</span>
              </div>
              <div className="vms-table-scroll">
                <table className="vms-table">
                  <thead>
                    <tr>
                      <th>PO No</th>
                      <th style={{ textAlign: 'right' }}>EPC Count (Total Tags)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ fontFamily: 'var(--font-mono)' }}>{selectedPO || '—'}</td>
                      <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontWeight: 700, color: '#047857' }}>{epcCount}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="vms-action-row">
            <button
              className="vms-confirm-btn"
              onClick={handleCreateChallan}
              disabled={!selectedPO || !file}
            >
              <CheckCircle2 size={16} />
              <span>CREATE CHALLAN</span>
            </button>
            <button
              className="vms-confirm-btn vms-confirm-btn--danger"
              onClick={handleClear}
              style={{ maxWidth: '180px' }}
            >
              <X size={16} />
              <span>CLEAR</span>
            </button>
          </div>

        </motion.div>
      </main>

      <footer className="vms-page-footer">
        <p>Copyright © {new Date().getFullYear()} | Design &amp; Developed by Markss Infotech Limited</p>
        <p>Version 1.0</p>
      </footer>
    </div>
  );
}
