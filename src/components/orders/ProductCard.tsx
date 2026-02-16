import React from 'react';
import type { Product } from '../../features/productsSlice';

interface ProductCardProps {
    product: Product;
    onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
    const [isHovered, setIsHovered] = React.useState(false);

    return (
        <div
            onClick={() => onClick(product)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
                cursor: 'pointer',
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial',
                background: '#fff',
                borderRadius: 16,
                border: '1px solid #f0f0f0',
                transition: 'all 0.3s',
                overflow: 'hidden' // Ensures image respects card border radius
            }}
        >
            {/* Image Container */}
            <div style={{
                background: '#f5f5f5', // Neutral background
                padding: 0,
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: 280,
                marginBottom: 12,
                overflow: 'hidden'
            }}>
                <img
                    alt={product.name}
                    src={product.image}
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        mixBlendMode: 'multiply'
                    }}
                />
            </div>

            {/* Content */}
            <div style={{ padding: '0 12px', minHeight: 80 }}>
                <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: '#262626' }}>
                    {product.name}
                </div>

                <div style={{ fontSize: 16, fontWeight: 700, color: '#389e0d', marginBottom: 8 }}>
                    ${product.price}
                </div>

                <div style={{ position: 'relative', height: 40 }}>
                    {/* Vendor Info */}
                    <div style={{
                        fontSize: 12,
                        color: '#8c8c8c',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        opacity: isHovered ? 0 : 1,
                        transition: 'opacity 0.3s ease-in-out',
                        pointerEvents: isHovered ? 'none' : 'auto'
                    }}>
                        Vendor
                        <div style={{ color: '#262626', fontWeight: 600, fontSize: 14 }}>
                            {product.vendor}
                        </div>
                    </div>

                    {/* Send Item Button */}
                    <div style={{
                        background: '#722ed1',
                        color: '#fff',
                        padding: '8px 16px',
                        borderRadius: 6,
                        textAlign: 'center',
                        fontWeight: 500,
                        fontSize: 14,
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        opacity: isHovered ? 1 : 0,
                        transform: isHovered ? 'translateY(0)' : 'translateY(10px)',
                        transition: 'all 0.3s ease-in-out',
                        pointerEvents: isHovered ? 'auto' : 'none',
                        boxShadow: '0 2px 8px rgba(114, 46, 209, 0.2)'
                    }}>
                        Send Item
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
