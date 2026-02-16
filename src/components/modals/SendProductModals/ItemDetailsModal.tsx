import React, { useState } from 'react';
import { Modal, Row, Col, Typography, Button, Space } from 'antd';
import type { Product } from '../../../features/productsSlice';

const { Title, Paragraph } = Typography;

interface ItemDetailsModalProps {
    open: boolean;
    product: Product | null;
    onClose: () => void;
    onNext: (details: { color: string; size: string }) => void;
    initialOptions?: { color: string; size: string };
}

const ItemDetailsModal: React.FC<ItemDetailsModalProps> = ({ open, product, onClose, onNext, initialOptions }) => {
    const [selectedColor, setSelectedColor] = useState(initialOptions?.color || 'red');
    const [selectedSize, setSelectedSize] = useState(initialOptions?.size || 'M');

    if (!product) return null;

    return (
        <Modal
            open={open}
            onCancel={onClose}
            width={1000}
            footer={null}
            destroyOnClose
            centered
            bodyStyle={{ padding: 0, overflow: 'hidden', borderRadius: 16 }}
            style={{ borderRadius: 16, overflow: 'hidden' }}
            closeIcon={<div style={{
                width: 30, height: 30, borderRadius: '50%', background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 16, color: '#000'
            }}>✕</div>}
        >
            <div style={{ padding: 24 }}>
                <Title level={3} style={{ marginTop: 0, marginBottom: 4 }}>Item Details</Title>
                <div style={{ color: '#595959', marginBottom: 24 }}>
                    Review product information, pricing, and specifications and other details below.
                </div>

                <Row gutter={40}>
                    {/* Left Column: Images */}
                    <Col xs={24} md={10}>
                        <div style={{
                            borderRadius: 12,
                            overflow: 'hidden',
                            background: '#f5f5f5', // Neutral background
                            height: 350,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 16,
                            position: 'relative'
                        }}>
                            {/* Simple pagination indicators at top left */}
                            {/* <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 4 }}>
                                {[1, 2, 3, 4, 5, 6].map((_, i) => (
                                    <div key={i} style={{ width: 24, height: 3, background: i === 0 ? '#fff' : 'rgba(255,255,255,0.5)', borderRadius: 2 }}></div>
                                ))}
                            </div> */}
                            <img src={product.image} style={{ width: '80%', height: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }} alt={product.name} />
                        </div>

                        <Row gutter={12}>
                            {[1, 2, 3].map((_, i) => (
                                <Col span={8} key={i}>
                                    <div style={{
                                        borderRadius: 8,
                                        overflow: 'hidden',
                                        background: '#f5f5f5',
                                        height: 80,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center'
                                    }}>
                                        <img src={product.image} style={{ width: '70%', height: 'auto', objectFit: 'contain', mixBlendMode: 'multiply' }} alt="thumbnail" />
                                    </div>
                                </Col>
                            ))}
                        </Row>

                        {/* Vendor Info Card */}
                        <div style={{
                            marginTop: 16,
                            border: '1px solid #f0f0f0',
                            borderRadius: 8,
                            padding: 12,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12
                        }}>
                            <div style={{ width: 32, height: 32, borderRadius: '50%', border: '1px solid #d9d9d9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span role="img" aria-label="store">🏪</span>
                            </div>
                            <div>
                                <div style={{ fontSize: 10, color: '#8c8c8c' }}>Vendor Name</div>
                                <div style={{ fontWeight: 600, color: '#262626' }}>{product.vendor}</div>
                            </div>
                        </div>
                    </Col>

                    {/* Right Column: Details */}
                    <Col xs={24} md={14}>
                        <Title level={3} style={{ marginTop: 0, marginBottom: 8 }}>{product.name}</Title>
                        <Title level={4} type="success" style={{ marginTop: 0, color: '#389e0d', marginBottom: 16 }}>${product.price}</Title>

                        <div style={{ marginBottom: 24 }}>
                            <div style={{ fontWeight: 600, marginBottom: 8 }}>Description</div>
                            <Paragraph type="secondary" style={{ lineHeight: 1.6 }}>
                                Unleash urban energy with every step. These PUMA kicks fuse street-smart style with athletic
                                performance, built for those who don't just walk, but move with purpose. Engineered with
                                responsive cushioning, breathable mesh, and a grippy rubber sole, they're designed to go the
                                distance. Unleash urban energy with every step. These PUMA kicks fuse street-smart style with
                                athletic performance, built for those who don't just walk, but move with purpose.
                            </Paragraph>
                        </div>

                        {/* Options Container */}
                        <div style={{ border: '1px solid #f0f0f0', borderRadius: 12, padding: 24 }}>
                            <Title level={4} style={{ marginTop: 0 }}>Product Options Available</Title>

                            <div style={{ marginTop: 16 }}>
                                <div style={{ fontWeight: 600, marginBottom: 8 }}>Select Colors</div>
                                <Space size={16} style={{ width: '100%' }}>
                                    {['Green', 'Yellow', 'Red'].map(color => (
                                        <div
                                            key={color}
                                            onClick={() => setSelectedColor(color.toLowerCase())}
                                            style={{
                                                flex: 1,
                                                textAlign: 'center',
                                                padding: '8px 24px',
                                                borderRadius: 6,
                                                border: selectedColor === color.toLowerCase() ? '1px solid #722ed1' : '1px solid #d9d9d9',
                                                color: selectedColor === color.toLowerCase() ? '#722ed1' : '#595959',
                                                cursor: 'pointer',
                                                background: '#fff',
                                                minWidth: 100
                                            }}
                                        >
                                            {color}
                                        </div>
                                    ))}
                                </Space>
                            </div>

                            <div style={{ marginTop: 24 }}>
                                <div style={{ fontWeight: 600, marginBottom: 8 }}>Select Size</div>
                                <Space size={16} style={{ width: '100%' }}>
                                    {['US-7', 'US-8', 'US-9'].map(size => (
                                        <div
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            style={{
                                                flex: 1,
                                                textAlign: 'center',
                                                padding: '8px 24px',
                                                borderRadius: 6,
                                                border: selectedSize === size ? '1px solid #722ed1' : '1px solid #d9d9d9',
                                                color: selectedSize === size ? '#722ed1' : '#595959',
                                                cursor: 'pointer',
                                                background: '#fff',
                                                minWidth: 100
                                            }}
                                        >
                                            {size}
                                        </div>
                                    ))}
                                </Space>
                            </div>
                        </div>

                        <div style={{ marginTop: 40, display: 'flex', justifyContent: 'flex-end', gap: 16 }}>
                            <Button onClick={onClose} size="large" style={{ borderRadius: 6, width: 120 }}>Back</Button>
                            <Button
                                type="primary"
                                size="large"
                                onClick={() => onNext({ color: selectedColor, size: selectedSize })}
                                style={{
                                    borderRadius: 6,
                                    width: 180,
                                    background: '#722ed1', // Primary purple
                                    borderColor: '#722ed1'
                                }}
                            >
                                Send Item
                            </Button>
                        </div>
                    </Col>
                </Row>
            </div>
        </Modal>
    );
};

export default ItemDetailsModal;
