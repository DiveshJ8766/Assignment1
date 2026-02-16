import React from 'react';
import { Card, Typography, Checkbox, Slider, Button, Collapse } from 'antd';
// import { useAppDispatch } from '../../features/hooks';
// import { setFilters } from '../../features/productsSlice'; // Need to implement filter actions in productsSlice or valid slice

const { Title, Text } = Typography;
const { Panel } = Collapse;

const OrderFiltersPanel: React.FC = () => {
    // const dispatch = useAppDispatch();

    const categories = ['Footwear', 'Electronics', 'Accessories', 'Clothing', 'Office'];
    const vendors = ['Adidas', 'Sony', 'Apple', 'Nike', 'Herschel'];

    const handleClearAll = () => {
        // dispatch(clearFilters()); // Implement this
    };

    const headerStyle = { fontWeight: 600, fontSize: 14 };

    return (
        <Card style={{ height: '100%', border: '1px solid #f0f0f0', borderRadius: 16, boxShadow: 'none', background: 'transparent' }} bodyStyle={{ padding: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, paddingRight: 16 }}>
                <Title level={4} style={{ margin: 0 }}>Filters</Title>
                <Button size="small" onClick={handleClearAll} style={{ borderRadius: 4 }}>Clear All</Button>
            </div>

            <Collapse
                defaultActiveKey={['1', '2', '3']}
                ghost
                expandIconPosition="end"
                style={{ background: 'transparent' }}
            >
                <Panel header={<span style={headerStyle}>Categories</span>} key="1" style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {categories.map((cat, index) => (
                            <Checkbox key={index} checked={index === 0} style={{ marginLeft: 0 }}>
                                <span style={{ color: '#595959' }}>{cat}</span>
                            </Checkbox>
                        ))}
                        <Text type="secondary" style={{ color: '#b37feb', cursor: 'pointer', marginTop: 4, display: 'block' }}>+10 More</Text>
                    </div>
                </Panel>

                <Panel header={<span style={headerStyle}>Price Range</span>} key="2" style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <div style={{ padding: '0 8px' }}>
                        <Slider
                            range
                            min={0}
                            max={8000}
                            defaultValue={[0, 8000]}
                            trackStyle={[{ background: '#b37feb' }]}
                            handleStyle={[{ borderColor: '#b37feb' }, { borderColor: '#b37feb' }]}
                        />
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                            <Text strong>$0</Text>
                            <Text strong>$8,000</Text>
                        </div>
                    </div>
                </Panel>

                <Panel header={<span style={headerStyle}>Vendors</span>} key="3">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {vendors.map((vendor, index) => (
                            <Checkbox key={index} checked={index === 0} style={{ marginLeft: 0 }}>
                                <span style={{ color: '#595959' }}>{vendor}</span>
                            </Checkbox>
                        ))}
                        <Text type="secondary" style={{ color: '#b37feb', cursor: 'pointer', marginTop: 4, display: 'block' }}>+10 More</Text>
                    </div>
                </Panel>
            </Collapse>
        </Card>
    );
};

export default OrderFiltersPanel;
