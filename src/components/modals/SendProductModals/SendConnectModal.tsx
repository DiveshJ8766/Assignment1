import React, { useState } from 'react';
import { Modal, Row, Col, Typography, Form, Input, Button } from 'antd';
import type { Product } from '../../../features/productsSlice';
import { DownOutlined } from '@ant-design/icons';
import { useAppDispatch } from '../../../features/hooks';
import { createOrder } from '../../../features/ordersSlice';

const { Title, Text } = Typography;

interface SendConnectModalProps {
    open: boolean;
    product: Product | null;
    selectedOptions: { color: string; size: string };
    onBack: () => void;
    onCloseAll: () => void;
    onSuccess: () => void;
}

const SendConnectModal: React.FC<SendConnectModalProps> = ({ open, product, onBack, onCloseAll, onSuccess }) => {
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();
    const [loading, setLoading] = useState(false);

    const handleConfirm = async () => {
        try {
            const values = await form.validateFields();
            setLoading(true);

            // Create Order Logic
            setTimeout(() => { // Mock API
                dispatch(createOrder({
                    id: `ORD-${Date.now()}`,
                    productId: product!.id,
                    recipientName: values.recipientName,
                    recipientEmail: values.recipientEmail,
                    address: {
                        line1: values.address1,
                        city: values.city,
                        state: values.state,
                        zip: values.zip,
                        country: values.country,
                    },
                    status: 'pending',
                    date: new Date().toISOString(),
                }));

                /* message.success({
                    content: 'Order sent successfully!',
                    icon: <CheckCircleFilled style={{ color: '#52c41a' }} />,
                }); */

                setLoading(false);
                onSuccess();
            }, 1000);
        } catch (info) {
            console.log('Validate Failed:', info);
        }
    };

    if (!product) return null;

    return (
        <Modal
            open={open}
            onCancel={onCloseAll}
            width={900}
            footer={null}
            destroyOnClose
            centered
            bodyStyle={{ padding: 0, height: 600, display: 'flex', flexDirection: 'column', borderRadius: 16 }}
            style={{ borderRadius: 16, overflow: 'hidden' }}
            title={<div style={{ padding: '24px 24px 0 24px' }}><Title level={4} style={{ margin: 0 }}>Send Gift</Title><div style={{ fontSize: 14, color: '#595959', fontWeight: 400, marginTop: 4 }}>Send a gift instantly to your recipient through fling out the details in the connect</div></div>}
            closeIcon={<div style={{
                width: 30, height: 30, borderRadius: '50%', background: '#fff',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)', fontSize: 16, color: '#000'
            }}>✕</div>}
        >
            <div style={{ padding: 24, flex: 1, overflowY: 'auto' }}>
                <Row gutter={24} style={{ height: '100%' }}>
                    <Col xs={24} md={8}>
                        <Title level={5} style={{ marginTop: 0 }}>Selected Item</Title>
                        <div style={{
                            borderRadius: 12,
                            overflow: 'hidden',
                            border: '1px solid #f0f0f0',
                            height: 'auto', // Allow it to take natural height or fixed
                            minHeight: 300,
                            display: 'flex',
                            flexDirection: 'column'
                        }}>
                            <div style={{
                                flex: 1,
                                background: '#f5f5f5', // Neutral background
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                minHeight: 200
                            }}>
                                <img src={product.image} style={{ width: '80%', maxHeight: 180, objectFit: 'contain', mixBlendMode: 'multiply' }} alt={product.name} />
                            </div>
                            <div style={{ padding: 16, background: '#fff' }}>
                                <Title level={5} style={{ marginTop: 0, marginBottom: 4 }}>{product.name}</Title>
                                <Text strong type="success" style={{ fontSize: 16, color: '#52c41a' }}>${product.price}</Text>
                            </div>
                        </div>
                    </Col>
                    <Col xs={24} md={16}>
                        <Form form={form} layout="vertical">
                            <Title level={5} style={{ marginTop: 0 }}>Recipient Details</Title>

                            <Form.Item name="recipientEmail" label="Recipient Email" required rules={[{ required: true, type: 'email' }]}>
                                <Input placeholder="Enter Email" style={{ borderRadius: 6 }} />
                            </Form.Item>

                            <Form.Item name="recipientName" label="Recipient Name" required rules={[{ required: true }]}>
                                <Input placeholder="Enter Email" style={{ borderRadius: 6 }} />
                            </Form.Item>

                            <Form.Item name="company" label="Recipient Company" required rules={[{ required: true }]}>
                                <Input placeholder="Enter Name" style={{ borderRadius: 6 }} />
                            </Form.Item>

                            <Title level={5} style={{ marginTop: 24 }}>Address Details</Title>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item name="address1" label="Address Line 1" required rules={[{ required: true }]}>
                                        <Input placeholder="Enter Address" style={{ borderRadius: 6 }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="address2" label="Address Line 2">
                                        <Input placeholder="Enter Address" style={{ borderRadius: 6 }} />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item name="country" label="Country" required rules={[{ required: true }]}>
                                        <Input placeholder="Country Name" style={{ borderRadius: 6 }} suffix={<DownOutlined style={{ fontSize: 10, color: '#bfbfbf' }} />} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="zip" label="Zip Code" required rules={[{ required: true }]}>
                                        <Input placeholder="Enter Code" style={{ borderRadius: 6 }} />
                                    </Form.Item>
                                </Col>
                            </Row>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item name="city" label="City" required rules={[{ required: true }]}>
                                        <Input placeholder="City Name" style={{ borderRadius: 6 }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item name="state" label="State" required rules={[{ required: true }]}>
                                        <Input placeholder="State Name" style={{ borderRadius: 6 }} />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </Form>
                    </Col>
                </Row>
            </div>

            <div style={{
                padding: '16px 24px',
                borderTop: '1px solid #f0f0f0',
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 12,
                background: '#fff',
                flexShrink: 0
            }}>
                <Button onClick={onBack} size="large" style={{ borderRadius: 6, width: 100 }}>Back</Button>
                <Button
                    type="primary"
                    size="large"
                    onClick={handleConfirm}
                    loading={loading}
                    style={{
                        borderRadius: 6,
                        paddingLeft: 30,
                        paddingRight: 30,
                        background: '#722ed1', // Primary purple
                        borderColor: '#722ed1',
                        width: 160
                    }}
                >
                    Confirm Order
                </Button>
            </div>
        </Modal>
    );
};

export default SendConnectModal;
