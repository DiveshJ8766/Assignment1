import React, { useMemo, useState } from 'react';
import { Table, Tag, Typography, Avatar, Dropdown, Space, Pagination, Select } from 'antd';
import type { MenuProps } from 'antd';
import { MoreOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { useAppSelector, useAppDispatch } from '../../features/hooks';
import { deleteProduct } from '../../features/productsSlice';

const { Text } = Typography;
const { Option } = Select;

const ProductTable: React.FC = () => {
    const dispatch = useAppDispatch();
    const { items, filterStatus, searchQuery, sortStatus } = useAppSelector((state) => state.products);
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(8);

    const filteredData = useMemo(() => {
        let result = items.filter((item) => {
            const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
            const matchesSearch =
                item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.id.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesStatus && matchesSearch;
        });

        if (sortStatus !== 'default') {
            result = [...result].sort((a, b) => { // Create a shallow copy before sorting
                if (sortStatus === 'price-asc') return a.price - b.price;
                if (sortStatus === 'price-desc') return b.price - a.price;
                if (sortStatus === 'name-asc') return a.name.localeCompare(b.name);
                if (sortStatus === 'name-desc') return b.name.localeCompare(a.name);
                return 0;
            });
        }

        return result;
    }, [items, filterStatus, searchQuery, sortStatus]);

    // Reset pagination when filter or search changes
    React.useEffect(() => {
        setCurrentPage(1);
    }, [filterStatus, searchQuery, sortStatus]);

    const handleDelete = (id: string) => {
        dispatch(deleteProduct(id));
    };

    // Pagination Logic
    const currentData = useMemo(() => {
        const start = (currentPage - 1) * pageSize;
        return filteredData.slice(start, start + pageSize);
    }, [filteredData, currentPage, pageSize]);

    const columns = [
        {
            title: 'Product Name',
            key: 'name',
            width: '40%',
            render: (_: any, record: any) => (
                <Space size={16}>
                    <Avatar shape="square" size={64} src={record.image} style={{ borderRadius: 8 }} />
                    <Space orientation="vertical" size={2}>
                        <Text strong style={{ fontSize: 16 }}>{record.name}</Text>
                        <Text strong type="success">${record.price}</Text>
                    </Space>
                </Space>
            ),
        },
        {
            title: 'Product ID',
            key: 'id',
            width: '20%',
            render: (_: any, record: any) => (
                <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    {/* Vertical Line Divider before Product ID */}
                    <div style={{ width: 1, height: 40, background: '#f0f0f0', marginRight: 24 }}></div>
                    <Space orientation="vertical" size={2}>
                        <Text type="secondary" style={{ fontSize: 12 }}>Product ID</Text>
                        <Text strong>{record.id.replace('P-', '')}</Text>
                    </Space>
                </div>
            ),
        },
        {
            title: 'Status',
            key: 'status',
            width: '20%',
            align: 'center' as const,
            render: (_: any, record: any) => (
                <Tag
                    style={{
                        borderRadius: 20,
                        padding: '4px 24px',
                        color: record.status === 'active' ? '#52c41a' : '#bfbfbf',
                        borderColor: record.status === 'active' ? '#b7eb8f' : '#d9d9d9',
                        background: record.status === 'active' ? '#f6ffed' : '#f5f5f5',
                        fontSize: 14,
                        textTransform: 'capitalize'
                    }}
                >
                    {record.status}
                </Tag>
            ),
        },
        {
            title: '',
            key: 'action',
            align: 'right' as const,
            render: (_: any, record: any) => {
                const items: MenuProps['items'] = [
                    { key: 'edit', label: 'Edit', icon: <EditOutlined /> },
                    { key: 'delete', label: 'Delete', icon: <DeleteOutlined />, danger: true, onClick: () => handleDelete(record.id) },
                ];
                return (
                    <Dropdown menu={{ items }} trigger={['click']}>
                        <div style={{
                            width: 32,
                            height: 32,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '1px solid #f0f0f0',
                            borderRadius: 8,
                            cursor: 'pointer'
                        }}>
                            <MoreOutlined style={{ fontSize: 18, color: '#8c8c8c' }} />
                        </div>
                    </Dropdown>
                );
            },
        },
    ];

    return (
        <div className="custom-table-container" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <style>
                {`
                .custom-table-container .ant-table {
                    background: transparent;
                }
                .custom-table-container .ant-table-container {
                    background: transparent !important;
                }
                .custom-table-container table {
                    border-collapse: separate !important; 
                    border-spacing: 0 12px !important;
                }
                .custom-table-container .ant-table-thead > tr > th {
                    background: transparent;
                    border-bottom: none;
                    color: #8c8c8c;
                    font-weight: 500;
                    padding-bottom: 0;
                }
                .custom-table-container .ant-table-tbody > tr > td {
                    background: #fff;
                    border-top: 1px solid #f0f0f0;
                    border-bottom: 1px solid #f0f0f0;
                    padding: 16px 24px;
                }
                .custom-table-container .ant-table-tbody > tr > td:first-child {
                    border-left: 1px solid #f0f0f0;
                    border-top-left-radius: 8px;
                    border-bottom-left-radius: 8px;
                }
                .custom-table-container .ant-table-tbody > tr > td:last-child {
                    border-right: 1px solid #f0f0f0;
                    border-top-right-radius: 8px;
                    border-bottom-right-radius: 8px;
                }
                
                /* Custom Pagination Styling */
                .custom-pagination .ant-pagination-item {
                    background: transparent;
                    border: none;
                    font-weight: 500;
                }
                .custom-pagination .ant-pagination-item a {
                    color: #595959;
                }
                .custom-pagination .ant-pagination-item-active {
                    background: transparent;
                    border: 1px solid #c0eb5f; /* Fallback/Debug, replacing with purple as requested */
                    border: 1px solid #722ed1;
                    border-radius: 6px;
                }
                .custom-pagination .ant-pagination-item-active a {
                    color: #722ed1 !important;
                }
                .custom-pagination .ant-pagination-prev .ant-pagination-item-link,
                .custom-pagination .ant-pagination-next .ant-pagination-item-link {
                    background: transparent;
                    border: none;
                    color: #bfbfbf;
                }
              `}
            </style>

            {/* Scrollable Table Area */}
            <div style={{ flex: 1, overflowY: 'auto', paddingRight: 4 }}>
                <Table
                    columns={columns}
                    dataSource={currentData}
                    rowKey="id"
                    pagination={false}
                    showHeader={false}
                    rowSelection={{
                        type: 'checkbox',
                        columnWidth: 48,
                    }}
                />
            </div>

            {/* Custom Pagination Footer */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '16px 0',
                background: '#fafafa'
            }}>
                <Pagination
                    className="custom-pagination"
                    current={currentPage}
                    total={filteredData.length}
                    pageSize={pageSize}
                    onChange={(page) => setCurrentPage(page)}
                    showSizeChanger={false}
                    itemRender={(_, type, originalElement) => {
                        if (type === 'prev') return <a style={{ color: '#bfbfbf', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 8px' }}>&lt;</a>;
                        if (type === 'next') return <a style={{ color: '#bfbfbf', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 8px' }}>&gt;</a>;
                        return originalElement;
                    }}
                />

                <Space size={16}>
                    <Text type="secondary">Total {filteredData.length} Products</Text>
                    <Select
                        defaultValue={8}
                        style={{ width: 100 }}
                        onChange={(value) => { setPageSize(value); setCurrentPage(1); }}
                        value={pageSize}
                    >
                        <Option value={8}>8 / page</Option>
                        <Option value={16}>16 / page</Option>
                        <Option value={24}>24 / page</Option>
                    </Select>
                </Space>
            </div>
        </div>
    );
};

export default ProductTable;

