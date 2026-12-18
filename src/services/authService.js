/**
 * Auth Service (MOCK — UI phase only).
 *
 * Replace `login` with an Axios call to the ASP.NET backend once the database
 * backup is available. The backend response should be mapped into this shape:
 *
 * {
 *   userId: string,
 *   username: string,
 *   displayName: string,
 *   role: string,
 *   isAdmin: boolean,                       // admin => access to all six modules + all sections
 *   allowedModules: string[],               // e.g. ['vendor-management']
 *   allowedSections: { [moduleId]: string[] } // e.g. { 'vendor-management': ['dashboard'] }, '*' = all
 * }
 */
import { ALL_SECTIONS } from '../utils/accessRegistry';

const MOCK_USERS = [
  {
    userId: 'SEC-001',
    username: 'admin',
    password: 'admin123',
    displayName: 'Administrator',
    role: 'GLOBAL ADMIN',
    isAdmin: true,
    allowedModules: [],
    allowedSections: {},
  },
  {
    userId: 'OP-88204',
    username: 'vendor',
    password: 'vendor123',
    displayName: 'Vendor Operator',
    role: 'VENDOR LOGISTICS',
    isAdmin: false,
    allowedModules: ['vendor-management'],
    allowedSections: {
      'vendor-management': ['dashboard', 'work-orders', 'asn-details'],
    },
  },
  {
    userId: 'SC-1102',
    username: 'sysconfig',
    password: 'sys123',
    displayName: 'Config Manager',
    role: 'SYSTEM CONFIGURATION',
    isAdmin: false,
    allowedModules: ['system-config', 'reports-analytics'],
    allowedSections: {
      'system-config': [ALL_SECTIONS],
      'reports-analytics': [ALL_SECTIONS],
    },
  },
  {
    userId: 'ST-4410',
    username: 'store',
    password: 'store123',
    displayName: 'Store Manager',
    role: 'STORE OPERATIONS',
    isAdmin: false,
    allowedModules: ['store-operations', 'reports-analytics'],
    allowedSections: {
      'store-operations': [ALL_SECTIONS],
      'reports-analytics': [ALL_SECTIONS],
    },
  },
];

/** Demo credentials shown on the sign-in screen during the UI phase. */
export const DEMO_ACCOUNTS = MOCK_USERS.map(({ username, password, role }) => ({
  username,
  password,
  role,
}));

export async function login(username, password) {
  await new Promise((resolve) => setTimeout(resolve, 500));

  const match = MOCK_USERS.find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase() && u.password === password
  );

  if (!match) {
    throw new Error('Invalid user name or password');
  }

  // eslint-disable-next-line no-unused-vars
  const { password: _omit, ...session } = match;
  return session;
}
