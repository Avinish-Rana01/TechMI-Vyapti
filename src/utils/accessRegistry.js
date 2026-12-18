/**
 * Access Registry — single source of truth for the two permission levels:
 *   Level 1: Modules  (the six console tiles)       -> user.allowedModules
 *   Level 2: Sections (features inside each module) -> user.allowedSections[moduleId]
 *
 * When the database backup arrives, the "allowed access / allowed section"
 * tables should map onto these ids (or these ids get renamed to match the DB).
 */

export const MODULES = [
  { id: 'system-config', name: 'System Configuration' },
  { id: 'hq-operations', name: 'HQ Operations' },
  { id: 'vendor-management', name: 'Vendor Management System' },
  { id: 'warehouse-management', name: 'Warehouse Management System' },
  { id: 'store-operations', name: 'Store Operations' },
  { id: 'reports-analytics', name: 'Reports & Analytics' },
];

/** Sections (inner features) per module. Modules without sections are not built yet. */
export const MODULE_SECTIONS = {
  'system-config': [
    { id: 'user-master', label: 'User Master', path: '/system-config/user-master' },
  ],
  'vendor-management': [
    { id: 'dashboard', label: 'Dashboard', path: '/vendor-management/dashboard' },
    { id: 'work-orders', label: 'Work Order Details', path: '/vendor-management/work-orders' },
    { id: 'tag-acknowledgement', label: 'Tag Receive Acknowledgement', path: '/vendor-management/tag-acknowledgement' },
    { id: 'asn-details', label: 'ASN Details', path: '/vendor-management/asn-details' },
    { id: 'tag-creation', label: 'Tag Creation', path: '/vendor-management/tag-creation' },
  ],
};

/** Wildcard meaning "every section of this module". */
export const ALL_SECTIONS = '*';

export function getModule(moduleId) {
  return MODULES.find((m) => m.id === moduleId);
}

export function getSection(moduleId, sectionId) {
  return (MODULE_SECTIONS[moduleId] || []).find((s) => s.id === sectionId);
}

/**
 * Where a user should land when opening a module: the first section they can access,
 * or the module root (placeholder page) for modules that are not built yet.
 */
export function getModuleEntryPath(moduleId, hasSectionAccess) {
  const sections = MODULE_SECTIONS[moduleId];
  if (!sections) return `/${moduleId}`;
  const firstAllowed = sections.find((s) => hasSectionAccess(moduleId, s.id));
  return firstAllowed ? firstAllowed.path : null;
}
