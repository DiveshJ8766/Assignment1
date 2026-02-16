import React from 'react';
import { Layout, Menu, Switch, Button, Avatar, Typography, type MenuProps } from 'antd';
import {
    DashboardOutlined,
    ShoppingOutlined,
    SendOutlined,
    BellOutlined,
    LeftOutlined,
    RightOutlined,
    LogoutOutlined
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../features/hooks';
import { toggleTheme, toggleSidebar } from '../../features/uiSlice';

const { Sider } = Layout;
const { Text } = Typography;

const Sidebar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const dispatch = useAppDispatch();
    const { isDarkMode, isSidebarCollapsed } = useAppSelector((state) => state.ui);

    const menuItems: MenuProps['items'] = [
        {
            key: 'dashboard',
            icon: <DashboardOutlined />,
            label: 'Dashboard',
        },
        {
            type: 'group',
            label: isSidebarCollapsed ? '' : 'ORDER',
            children: [
                {
                    key: '/products',
                    icon: <ShoppingOutlined />,
                    label: 'Product List',
                },
                {
                    key: '/send-products',
                    icon: <SendOutlined />,
                    label: 'Order List',
                },
            ],
        },
        {
            type: 'group',
            label: isSidebarCollapsed ? '' : 'SYSTEM',
            children: [
                {
                    key: 'notifications',
                    icon: <BellOutlined />,
                    label: 'Notifications',
                },
                {
                    key: 'darkmode',
                    icon: <span style={{ transform: 'rotate(-30deg)', display: 'inline-block' }}><span style={{ display: 'block', width: 14, height: 14, background: 'transparent', borderRadius: '50%', border: '2px solid currentColor' }}></span></span>,
                    label: (
                        <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                            <span>Dark Mode</span>
                            <Switch size="small" checked={isDarkMode} onChange={() => dispatch(toggleTheme())} onClick={(_, e) => e.stopPropagation()} />
                        </span>
                    ),
                },
            ],
        },
    ];

    return (
        <Sider
            width={260}
            theme="light"
            collapsible
            collapsed={isSidebarCollapsed}
            onCollapse={() => dispatch(toggleSidebar())}
            trigger={null}
            style={{
                background: '#fff',
                borderRight: '1px solid #f0f0f0',
                position: 'relative',
                height: '100vh',
                left: 0,
                top: 0,
                bottom: 0,
            }}
        >
            {/* Header / Logo */}
            <div style={{
                height: 64,
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: isSidebarCollapsed ? 'center' : 'space-between'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{
                        minWidth: 32,
                        width: 32,
                        height: 32,
                        background: '#9f5ae5',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: 18
                    }}>
                        <div style={{ transform: 'rotate(-45deg)', marginTop: -2 }}>∞</div>
                    </div>
                    {!isSidebarCollapsed && (
                        <span style={{ fontSize: 18, fontWeight: 'bold', color: '#1f1f1f', letterSpacing: 0.5 }}>BIRDBOX</span>
                    )}
                </div>

                {!isSidebarCollapsed && (
                    <Button
                        type="text"
                        icon={<LeftOutlined style={{ fontSize: 12 }} />}
                        onClick={() => dispatch(toggleSidebar())}
                        style={{ background: '#f5f5f5', borderRadius: 4, width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    />
                )}
            </div>

            {/* Navigation */}
            <Menu
                mode="inline"
                selectedKeys={[location.pathname]}
                style={{ borderRight: 0 }}
                items={menuItems}
                onClick={({ key }) => {
                    if (key === 'darkmode') return;
                    if (key.startsWith('/')) {
                        navigate(key);
                    }
                }}
            />

            {/* Custom Toggle for Collapsed State */}
            {isSidebarCollapsed && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 12 }}>
                    <Button
                        type="text"
                        icon={<RightOutlined />}
                        onClick={() => dispatch(toggleSidebar())}
                    />
                </div>
            )}

            {/* Footer Section */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                width: '100%',
                padding: isSidebarCollapsed ? '24px 8px' : '24px',
                borderTop: '1px solid #f0f0f0',
                overflow: 'hidden'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24, minHeight: 40 }}>
                    <Avatar size={40} src="https://i.pravatar.cc/150?u=mia" style={{ border: '2px solid #fff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', flexShrink: 0 }} />
                    {!isSidebarCollapsed && (
                        <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                            <Text strong style={{ lineHeight: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Mia Smith</Text>
                            <Text type="secondary" style={{ fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Vendor</Text>
                        </div>
                    )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', color: '#595959', paddingLeft: 4, minHeight: 24 }}>
                    <LogoutOutlined style={{ flexShrink: 0 }} />
                    {!isSidebarCollapsed && <Text style={{ color: 'inherit', whiteSpace: 'nowrap' }}>Log Out</Text>}
                </div>
            </div>
        </Sider>
    );
};

export default Sidebar;
