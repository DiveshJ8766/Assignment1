import React, { useState } from 'react';
import ItemDetailsModal from './ItemDetailsModal';
import SendConnectModal from './SendConnectModal';
import OrderSuccessModal from './OrderSuccessModal';
import type { Product } from '../../../features/productsSlice';

interface SendProductFlowProps {
    open: boolean;
    product: Product | null;
    onClose: () => void;
}

const SendProductFlow: React.FC<SendProductFlowProps> = ({ open, product, onClose }) => {
    const [step, setStep] = useState<1 | 2 | 3>(1);
    const [selectedOptions, setSelectedOptions] = useState({ color: '', size: '' });

    const handleNext = (options: { color: string; size: string }) => {
        setSelectedOptions(options);
        setStep(2);
    };

    const handleSuccess = () => {
        setStep(3);
    };

    const handleBack = () => {
        setStep(1);
    };

    const handleCloseAll = () => {
        setStep(1);
        onClose();
    };

    if (step === 1) {
        return (
            <ItemDetailsModal
                open={open}
                product={product}
                onClose={handleCloseAll}
                onNext={handleNext}
                initialOptions={selectedOptions}
            />
        );
    }

    if (step === 2) {
        return (
            <SendConnectModal
                open={open}
                product={product}
                selectedOptions={selectedOptions}
                onBack={handleBack}
                onCloseAll={handleCloseAll}
                onSuccess={handleSuccess}
            />
        );
    }

    return (
        <OrderSuccessModal
            open={open}
            onClose={handleCloseAll}
        />
    );
};

export default SendProductFlow;
