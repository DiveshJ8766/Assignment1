import React, { useState } from 'react';
import { Typography, Button, Space } from 'antd';
import { DownOutlined, GlobalOutlined } from '@ant-design/icons';
import ProductFilters from '../components/products/ProductFilters';
import ProductTable from '../components/products/ProductTable';
import AddProductModal from '../components/modals/AddProductModal';

const { Title, Text } = Typography;

const ProductListPage: React.FC = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            {/* Header - Shifted upper by reducing margin */}
            <div className="page-header" style={{ marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
                <Title level={2} style={{ margin: 0 }}>Product List</Title>
                <Button style={{ borderRadius: 6 }}>All Categories <DownOutlined /></Button>
            </div>

            <div style={{ flexShrink: 0 }}>
                <ProductFilters onAddProduct={() => setIsModalOpen(true)} />
            </div>

            {/* Table Container - Flex grow to fill space, internal scroll */}
            <div style={{ flex: 1, overflow: 'hidden' }}>
                <ProductTable />
            </div>

            {/* Global Footer */}
            <div style={{
                marginTop: 0,
                borderTop: '1px solid #f0f0f0',
                padding: '12px 16px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexShrink: 0,
                background: '#fff',
                marginLeft: -24,
                marginRight: -24,
                width: 'calc(100% + 48px)',
                position: 'relative',
                bottom: -24
            }}>
                <Space size={16}>
                    <Text type="secondary" style={{ fontSize: 12 }}>©2025 Send365. All Right Reserved</Text>
                    <Text type="secondary" style={{ fontSize: 12, cursor: 'pointer' }}>Privacy Policy</Text>
                    <Text type="secondary" style={{ fontSize: 12 }}>Version 2.8.1</Text>
                </Space>

                <Button size="small" icon={<GlobalOutlined />} style={{ borderRadius: 6 }}>
                    English <DownOutlined style={{ fontSize: 10 }} />
                </Button>
            </div>

            <AddProductModal
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
};

export default ProductListPage;
