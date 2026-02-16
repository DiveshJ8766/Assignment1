import React, { useState } from 'react';
import { Modal, Form, Input, Select, InputNumber, Row, Col, Typography, Button } from 'antd';
import { InboxOutlined, DeleteOutlined, CheckCircleFilled } from '@ant-design/icons';
import { useAppDispatch } from '../../features/hooks';
import { addProduct } from '../../features/productsSlice';

const { Title, Text } = Typography;
const { TextArea } = Input;

// Simple random ID generator
const generateId = () => `P-${Math.floor(1000 + Math.random() * 9000)}`;

interface AddProductModalProps {
    open: boolean;
    onClose: () => void;
}

const AddProductModal: React.FC<AddProductModalProps> = ({ open, onClose }) => {
    const [form] = Form.useForm();
    const dispatch = useAppDispatch();
    const [loading, setLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleOk = async () => {
        try {
            const values = await form.validateFields();
            setLoading(true);

            // Simulate API call
            setTimeout(() => {
                dispatch(addProduct({
                    id: generateId(),
                    name: values.name,
                    category: values.category,
                    price: values.price,
                    description: values.description,
                    processingTime: values.processingTime,
                    status: 'active',
                    image: `https://picsum.photos/200?random=${Math.floor(Math.random() * 1000)}`,
                    vendor: 'Internal',
                }));

                // Show success state
                setLoading(false);
                setIsSuccess(true);

                // Clear form in background
                form.resetFields();
            }, 1000);
        } catch (error) {
            console.log('Validation Failed:', error);
        }
    };

    const handleClose = () => {
        setIsSuccess(false);
        onClose();
    };

    // Render Success View
    if (isSuccess) {
        return (
            <Modal
                title={null}
                open={open}
                onCancel={handleClose}
                footer={null}
                width={500}
                centered
                styles={{
                    body: { padding: '40px 24px', textAlign: 'center' }
                }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                    <CheckCircleFilled style={{ fontSize: 64, color: '#52c41a' }} />
                    <Title level={4} style={{ margin: 0 }}>Product added Successfully</Title>
                    <Text type="secondary">Your request has been completed</Text>
                </div>
            </Modal>
        );
    }

    return (
        <Modal
            title={<Title level={4} style={{ margin: 0 }}>Add Product</Title>}
            open={open}
            onOk={handleOk}
            onCancel={onClose}
            width={1000} // Bigger modal
            okText="Add Product"
            cancelText="Cancel"
            confirmLoading={loading}
            centered
            okButtonProps={{
                style: { background: '#722ed1', borderColor: '#722ed1', height: 40, borderRadius: 6, padding: '0 32px' }
            }}
            cancelButtonProps={{
                style: { height: 40, borderRadius: 6, padding: '0 32px' }
            }}
            styles={{
                // Removed scrollbar constraints
                body: { padding: '24px 0' }
            }}
        >
            <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                Provide product details, images, and pricing to make your Product available on the platform
            </Text>

            <Form form={form} layout="vertical" requiredMark="optional">
                <Row gutter={48}>
                    {/* Left Column: General Information */}
                    <Col xs={24} md={12}>
                        <div style={{ background: '#fff', borderRadius: 8 }}>
                            <Title level={5} style={{ marginBottom: 24 }}>General Information</Title>

                            <Form.Item
                                name="name"
                                label={<Text strong>Name <span style={{ color: '#ff4d4f' }}>*</span></Text>}
                                rules={[{ required: true, message: 'Please enter product name' }]}
                            >
                                <Input placeholder="Product Name" style={{ height: 40, borderRadius: 6 }} />
                            </Form.Item>

                            <Form.Item
                                name="description"
                                label={<Text strong>Description <span style={{ color: '#ff4d4f' }}>*</span></Text>}
                                rules={[{ required: true, message: 'Please enter description' }]}
                            >
                                <TextArea rows={5} placeholder="Add Description..." style={{ borderRadius: 6, resize: 'none' }} />
                            </Form.Item>

                            <Form.Item
                                name="category"
                                label={<Text strong>Category <span style={{ color: '#ff4d4f' }}>*</span></Text>}
                                rules={[{ required: true, message: 'Select a category' }]}
                            >
                                <Select placeholder="Select" style={{ height: 40 }} getPopupContainer={trigger => trigger.parentNode}>
                                    <Select.Option value="Footwear">Footwear</Select.Option>
                                    <Select.Option value="Electronics">Electronics</Select.Option>
                                    <Select.Option value="Accessories">Accessories</Select.Option>
                                </Select>
                            </Form.Item>

                            <Row gutter={16}>
                                <Col span={12}>
                                    <Form.Item
                                        name="processingTime"
                                        label={<Text strong>Processing Time <span style={{ color: '#ff4d4f' }}>*</span></Text>}
                                        rules={[{ required: true, message: 'Required' }]}
                                    >
                                        <Input placeholder="Enter Time" style={{ height: 40, borderRadius: 6 }} />
                                    </Form.Item>
                                </Col>
                                <Col span={12}>
                                    <Form.Item
                                        name="price"
                                        label={<Text strong>Price <span style={{ color: '#ff4d4f' }}>*</span></Text>}
                                        rules={[{ required: true, message: 'Required' }]}
                                    >
                                        <InputNumber
                                            placeholder="Enter Price"
                                            prefix="$"
                                            style={{ width: '100%', height: 40, borderRadius: 6, paddingTop: 4 }}
                                            min={0}
                                        />
                                    </Form.Item>
                                </Col>
                            </Row>
                        </div>
                    </Col>

                    {/* Right Column: Product Media */}
                    <Col xs={24} md={12}>
                        <div style={{ background: '#fff', borderRadius: 8 }}>
                            <Title level={5} style={{ marginBottom: 24 }}>Product Media</Title>

                            <Form.Item
                                label={<Text strong>Product Photos <span style={{ color: '#ff4d4f' }}>*</span></Text>}
                                required
                            >
                                <div
                                    style={{
                                        background: '#fafafa',
                                        border: '1px dashed #d9d9d9',
                                        borderRadius: 8,
                                        padding: '40px 0',
                                        textAlign: 'center'
                                    }}
                                >
                                    <p className="ant-upload-drag-icon">
                                        <InboxOutlined style={{ color: '#722ed1', fontSize: 48 }} />
                                    </p>
                                    <p className="ant-upload-text" style={{ fontSize: 16 }}>
                                        Drop your Images, or <span style={{ color: '#722ed1', cursor: 'pointer' }}>Click to Browse</span>
                                    </p>
                                    <p className="ant-upload-hint" style={{ color: '#8c8c8c' }}>
                                        1600 x 1200 (4:3) recommended, up to 10MB
                                    </p>
                                </div>
                            </Form.Item>
                        </div>
                    </Col>
                </Row>
            </Form>
        </Modal>
    );
};

export default AddProductModal;
