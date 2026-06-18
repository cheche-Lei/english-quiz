'use client';
import { useRouter, usePathname } from 'next/navigation';
import { HomeOutlined, FileTextOutlined, EditOutlined, BarChartOutlined } from '@ant-design/icons';

const NAV = [
  { path: '/', icon: <HomeOutlined />, label: '首頁' },
  { path: '/vocabulary', icon: <FileTextOutlined />, label: '字彙' },
  { path: '/grammar', icon: <EditOutlined />, label: '文法' },
  { path: '/progress', icon: <BarChartOutlined />, label: '進度' },
];

export default function BottomNav() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        background: '#ffffff',
        borderTop: '1px solid #e8e8e8',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '10px 0 max(10px, env(safe-area-inset-bottom))',
        zIndex: 1000,
      }}
    >
      {NAV.map(item => {
        const active =
          item.path === '/'
            ? pathname === '/'
            : pathname.startsWith(item.path);
        return (
          <button
            key={item.path}
            onClick={() => router.push(item.path)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              padding: '4px 20px',
              color: active ? '#1a1a1a' : '#cccccc',
              fontSize: 11,
              fontFamily: 'inherit',
              transition: 'color 0.15s',
            }}
          >
            <span style={{ fontSize: 19 }}>{item.icon}</span>
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
