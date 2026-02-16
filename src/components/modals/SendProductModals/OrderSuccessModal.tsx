import React from 'react';
import { Modal, Typography } from 'antd';
import { CheckCircleFilled } from '@ant-design/icons';

const { Title, Text } = Typography;

interface OrderSuccessModalProps {
    open: boolean;
    onClose: () => void;
}

const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({ open, onClose }) => {
    return (
        <Modal
            open={open}
            onCancel={onClose}
            footer={null}
            centered
            width={500}
            destroyOnClose
            closeIcon={null}
            bodyStyle={{ padding: 40, textAlign: 'center' }}
            style={{ borderRadius: 16, overflow: 'hidden' }}
        >
            <CheckCircleFilled style={{ fontSize: 80, color: '#52c41a', marginBottom: 24 }} />
            <Title level={3} style={{ marginBottom: 8 }}>Order Sent Successfully!</Title>
            <Text type="secondary" style={{ fontSize: 16 }}>
                Your Order has been successfully created.
            </Text>
        </Modal>
    );
};

export default OrderSuccessModal;
