import React from 'react';
import { Layout } from 'antd';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const { Content } = Layout;

const MainLayout: React.FC = () => {
    return (
        <Layout style={{ height: '100vh' }}>
            <Sidebar />
            <Layout style={{ padding: '0 24px 24px', overflow: 'hidden', background: '#fafafa' }}>
                <Content
                    style={{
                        padding: 0,
                        margin: 0,
                        marginTop: 24,
                        overflow: 'hidden',
                        height: '100%',
                        borderRadius: 8,
                    }}
                >
                    <div style={{
                        background: '#fff',
                        height: '100%',
                        borderRadius: 8,
                        overflow: 'hidden',
                        padding: 24
                    }}>
                        <Outlet />
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
};

export default MainLayout;
