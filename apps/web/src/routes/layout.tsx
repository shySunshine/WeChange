import { Outlet, useLocation, useNavigate } from '@modern-js/runtime/router';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/square', label: 'Square' },
  { path: '/profile', label: 'Profile' },
] as const;

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Top Navigation Bar */}
      <nav
        style={{
          display: 'flex',
          gap: 16,
          padding: '12px 24px',
          borderBottom: '1px solid #e0e0e0',
          background: '#fff',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <span style={{ fontWeight: 700, marginRight: 16, fontSize: 18 }}>💪 weChange</span>
        {NAV_ITEMS.map((item) => (
          <button
            key={item.path}
            type="button"
            onClick={() => navigate(item.path)}
            style={{
              padding: '8px 16px',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontWeight: location.pathname === item.path ? 700 : 400,
              background: location.pathname === item.path ? '#f0f0f0' : 'transparent',
              fontSize: 15,
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Page Content */}
      <main style={{ flex: 1 }}>
        <Outlet />
      </main>

      {/* Bottom Navigation Bar (mobile-friendly) */}
      <nav
        style={{
          display: 'flex',
          justifyContent: 'space-around',
          padding: '10px 0',
          borderTop: '1px solid #e0e0e0',
          background: '#fff',
          position: 'sticky',
          bottom: 0,
        }}
      >
        {NAV_ITEMS.map((item) => (
          <button
            key={item.path}
            type="button"
            onClick={() => navigate(item.path)}
            style={{
              padding: '8px 20px',
              border: 'none',
              borderRadius: 6,
              cursor: 'pointer',
              fontWeight: location.pathname === item.path ? 700 : 400,
              background: location.pathname === item.path ? '#f0f0f0' : 'transparent',
              fontSize: 14,
            }}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
