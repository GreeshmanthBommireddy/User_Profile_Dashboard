import React from 'react';
import { Spin, Typography } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';


const { Text } = Typography;

const LoadingSpinner: React.FC = () => {
  
  const antIcon = <LoadingOutlined style={{ fontSize: 48, color: '#1890ff' }} spin />;

  return (
    <div className="loading-container">
      <Spin indicator={antIcon} size="large" />
      <Text className="loading-text">Loading user profiles...</Text>
    
      <div className="spinner" style={{ marginTop: '16px' }}></div>
    </div>
  );
};

export default LoadingSpinner;