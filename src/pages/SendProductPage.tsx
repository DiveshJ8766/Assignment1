import React, { useState } from 'react';
import { Row, Col, Typography, Input, Empty, Button, Space } from 'antd';
import { GlobalOutlined, DownOutlined, SortAscendingOutlined } from '@ant-design/icons';
import { useAppSelector } from '../features/hooks';
import OrderFiltersPanel from '../components/orders/OrderFiltersPanel'; // Verify path
import ProductCard from '../components/orders/ProductCard'; // Verify path
import SendProductFlow from '../components/modals/SendProductModals/SendProductFlow';
import type { Product } from '../features/productsSlice';

const { Title, Text } = Typography;

const SendProductPage: React.FC = () => {
    const { items } = useAppSelector((state) => state.products);
    const [search, setSearch] = useState('');

    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [isFlowOpen, setIsFlowOpen] = useState(false);

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.vendor.toLowerCase().includes(search.toLowerCase())
    );

    const handleProductClick = (product: Product) => {
        setSelectedProduct(product);
        setIsFlowOpen(true);
    };

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', overflowX: 'hidden' }}>
            <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, padding: '0 24px' }}>
                <Title level={2} style={{ margin: 0 }}>Send Item</Title>
                <div style={{ display: 'flex', gap: 16 }}>
                    <Input
                        placeholder="Search Items..."
                        onChange={e => setSearch(e.target.value)}
                        style={{ width: 400, borderRadius: 6 }}
                        allowClear
                    />
                    <Button icon={<SortAscendingOutlined />} style={{ borderRadius: 6 }}>Sort <DownOutlined style={{ fontSize: 10 }} /></Button>
                </div>
            </div>

            <div style={{ flex: 1, overflow: 'hidden', padding: '0 24px' }}>
                <Row gutter={24} style={{ height: '100%', overflowX: 'hidden' }}>
                    <Col xs={24} lg={5} style={{ height: '100%', overflowY: 'auto' }}>
                        <OrderFiltersPanel />
                    </Col>
                    <Col xs={24} lg={19} style={{ height: '100%', display: 'flex', flexDirection: 'column', paddingLeft: 24 }}>
                        <div style={{ flex: 1, overflowY: 'auto', paddingRight: 8, paddingBottom: 24, overflowX: 'hidden' }}>
                            {filteredItems.length > 0 ? (
                                <Row gutter={[24, 24]}>
                                    {filteredItems.map(item => (
                                        <Col xs={24} sm={12} md={8} lg={8} xl={6} key={item.id}>
                                            <ProductCard product={item} onClick={() => handleProductClick(item)} />
                                        </Col>
                                    ))}
                                </Row>
                            ) : (
                                <Empty description="No products found" />
                            )}
                        </div>
                    </Col>
                </Row>
            </div>

            <SendProductFlow
                open={isFlowOpen}
                product={selectedProduct}
                onClose={() => setIsFlowOpen(false)}
            />

            {/* Global Footer */}
            <div style={{
                marginTop: 0,
                borderTop: '1px solid #f0f0f0',
                padding: '12px 24px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexShrink: 0,
                background: '#fff',
                position: 'relative',
                bottom: 0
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
        </div>
    );
};

export default SendProductPage;
