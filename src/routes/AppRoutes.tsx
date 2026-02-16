import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../components/common/MainLayout';
import ProductListPage from '../pages/ProductListPage';
import SendProductPage from '../pages/SendProductPage';

const AppRoutes: React.FC = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/products" replace />} />
                    <Route path="products" element={<ProductListPage />} />
                    <Route path="send-products" element={<SendProductPage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
