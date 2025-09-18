import React from 'react';
import { Button, Typography, Space } from 'antd';
import { UserOutlined, HeartOutlined, EditOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title, Paragraph } = Typography;

const Index = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <Title level={1} className="text-6xl font-bold text-gray-800 mb-4">
            User Profiles Dashboard
          </Title>
          <Paragraph className="text-xl text-gray-600 mb-8">
            A modern, responsive React application for managing user profiles with real-time data fetching and interactive UI components.
          </Paragraph>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <UserOutlined className="text-4xl text-blue-500 mb-4" />
            <Title level={4}>User Management</Title>
            <Paragraph>Display, edit, and delete user profiles with ease</Paragraph>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <HeartOutlined className="text-4xl text-red-500 mb-4" />
            <Title level={4}>Interactive UI</Title>
            <Paragraph>Like/unlike functionality with smooth animations</Paragraph>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <EditOutlined className="text-4xl text-green-500 mb-4" />
            <Title level={4}>Real-time Updates</Title>
            <Paragraph>Live data fetching from JSONPlaceholder API</Paragraph>
          </div>
        </div>

        <Space size="large">
          <Button type="primary" size="large" onClick={handleGetStarted}>
            Get Started
          </Button>
          <Button size="large" href="https://github.com/yourusername/user-profiles-dashboard">
            View on GitHub
          </Button>
        </Space>
      </div>
    </div>
  );
};

export default Index;
