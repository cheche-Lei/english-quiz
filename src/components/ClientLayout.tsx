'use client';
import { ConfigProvider, Layout } from 'antd';
import BottomNav from './BottomNav';

const { Content } = Layout;

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        token: {
          colorBgBase: '#f6f6f6',
          colorBgContainer: '#ffffff',
          colorBgElevated: '#ffffff',
          colorBorder: '#e8e8e8',
          colorBorderSecondary: '#efefef',
          colorPrimary: '#333333',
          colorPrimaryHover: '#111111',
          colorText: '#1a1a1a',
          colorTextSecondary: '#888888',
          colorTextTertiary: '#bbbbbb',
          colorTextPlaceholder: '#cccccc',
          borderRadius: 7,
          fontFamily: "'Inter', 'PingFang TC', -apple-system, sans-serif",
          fontSize: 14,
          lineHeight: 1.6,
        },
        components: {
          Modal: {
            colorBgElevated: '#ffffff',
            colorBorderSecondary: '#efefef',
          },
          Input: {
            colorBgContainer: '#ffffff',
            colorBorder: '#e0e0e0',
          },
          Select: {
            colorBgContainer: '#ffffff',
            colorBorder: '#e0e0e0',
            optionSelectedBg: '#f0f0f0',
            colorBgElevated: '#ffffff',
          },
          Tag: {
            borderRadius: 4,
          },
          Divider: {
            colorSplit: '#efefef',
          },
          Progress: {
            colorInfo: '#555555',
          },
        },
      }}
    >
      <Layout style={{ minHeight: '100dvh', background: '#f6f6f6' }}>
        <Content
          style={{
            padding: '0 16px',
            paddingBottom: 88,
            maxWidth: 640,
            margin: '0 auto',
            width: '100%',
          }}
        >
          {children}
        </Content>
        <BottomNav />
      </Layout>
    </ConfigProvider>
  );
}
