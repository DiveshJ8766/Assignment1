import React from 'react';
import { Input, Button, Space, Dropdown, type MenuProps } from 'antd';
import { SearchOutlined, PlusOutlined, FilterOutlined, CheckSquareOutlined, SortAscendingOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import { useAppDispatch, useAppSelector } from '../../features/hooks';
import { setFilterStatus, setSearchQuery, setSortStatus } from '../../features/productsSlice';

interface ProductFiltersProps {
    onAddProduct: () => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({ onAddProduct }) => {
    const dispatch = useAppDispatch();
    const filterStatus = useAppSelector((state) => state.products.filterStatus);

    const items = useAppSelector((state) => state.products.items);

    const counts = {
        all: items.length,
        active: items.filter(i => i.status === 'active').length,
        inactive: items.filter(i => i.status === 'inactive').length
    };

    // Custom Tab Comp
    const FilterTab = ({ label, count, status, isActive }: { label: string, count: number, status: any, isActive: boolean }) => (
        <div
            onClick={() => dispatch(setFilterStatus(status))}
            style={{
                cursor: 'pointer',
                background: isActive ? '#f9f0ff' : '#fff', // Light purple bg for active, white for inactive
                color: isActive ? '#722ed1' : '#595959',
                border: isActive ? '1px solid #722ed1' : '1px solid #f0f0f0',
                padding: '6px 16px',
                borderRadius: 6,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontWeight: 500,
                transition: 'all 0.3s'
            }}
        >
            {label}
            <div style={{
                background: isActive ? '#722ed1' : '#f5f5f5',
                color: isActive ? '#fff' : '#8c8c8c',
                padding: '0 8px',
                borderRadius: 12,
                fontSize: 12,
                lineHeight: '20px'
            }}>
                {count}
            </div>
        </div>
    );

    const sortMenu: MenuProps['items'] = [
        {
            key: 'name-asc',
            label: 'Name (A-Z)',
            onClick: () => dispatch(setSortStatus('name-asc')),
        },
        {
            key: 'name-desc',
            label: 'Name (Z-A)',
            onClick: () => dispatch(setSortStatus('name-desc')),
        },
        {
            key: 'price-asc',
            label: 'Price (Low-High)',
            onClick: () => dispatch(setSortStatus('price-asc')),
        },
        {
            key: 'price-desc',
            label: 'Price (High-Low)',
            onClick: () => dispatch(setSortStatus('price-desc')),
        },
    ];

    return (
        <div style={{ padding: '0 0 24px 0' }}>
            {/* Status Tabs */}
            <Space size={12} style={{ marginBottom: 24, flexWrap: 'wrap' }}>
                <FilterTab label="All" count={counts.all} status="all" isActive={filterStatus === 'all'} />
                <FilterTab label="Active" count={counts.active} status="active" isActive={filterStatus === 'active'} />
                <FilterTab label="Inactive" count={counts.inactive} status="inactive" isActive={filterStatus === 'inactive'} />
            </Space>

            {/* Toolbar */}
            <div style={{
                background: '#fff',
                padding: 16,
                borderRadius: 8,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 16,
                boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
            }}>
                <Space wrap>
                    <Input
                        placeholder="Search Product"
                        prefix={<SearchOutlined style={{ color: '#bfbfbf' }} />}
                        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                        style={{ width: 300, borderRadius: 6 }}
                        allowClear
                    />
                    <Button icon={<FilterOutlined />} style={{ borderRadius: 6 }} />
                    <Button icon={<CheckSquareOutlined />} style={{ borderRadius: 6 }}>Bulk Action</Button>
                </Space>


                <Space wrap>
                    <Dropdown menu={{ items: sortMenu }} trigger={['click']}>
                        <Button icon={<SortAscendingOutlined />} style={{ borderRadius: 6 }}>Sort</Button>
                    </Dropdown>
                    <Button icon={<QuestionCircleOutlined />} style={{ borderRadius: 6 }}>Support</Button>
                    <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={onAddProduct}
                        style={{ borderRadius: 6, paddingLeft: 20, paddingRight: 20 }}
                    >
                        Add Product
                    </Button>
                </Space>
            </div>
        </div>
    );
};

export default ProductFilters;
