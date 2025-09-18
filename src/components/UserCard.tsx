import React from 'react';
import { Card, Button, Typography, Space, Row, Col, Popconfirm } from 'antd';
import { HeartOutlined, HeartFilled, EditOutlined, DeleteOutlined, MailOutlined, PhoneOutlined, GlobalOutlined, HomeOutlined, BankOutlined } from '@ant-design/icons';


const { Text, Title } = Typography;

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  phone: string;
  website: string;
  company: {
    name: string;
  };
  liked?: boolean;
}

interface UserCardProps {
  user: User;
  onLike: (userId: number) => void;
  onEdit: (user: User) => void;
  onDelete: (userId: number) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onLike, onEdit, onDelete }) => {

  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card
      className="user-card"
      hoverable
      style={{ height: '100%' }}
      cover={
        <div style={{ textAlign: 'center', padding: '24px 24px 16px' }}>
          <img
            src={avatarUrl}
            alt={`${user.name}'s avatar`}
            className="user-avatar"
            onError={(e) => {
            
              const target = e.target as HTMLImageElement;
              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=1890ff&color=fff&size=80`;
            }}
          />
          <Title level={4} className="user-name" style={{ marginTop: '16px', marginBottom: '8px' }}>
            {user.name}
          </Title>
          <Text className="user-email" style={{ fontSize: '14px' }}>
            @{user.username}
          </Text>
        </div>
      }
      actions={[
        <Button
          key="like"
          type="text"
          icon={user.liked ? <HeartFilled style={{ color: '#ff4d4f' }} /> : <HeartOutlined />}
          onClick={() => onLike(user.id)}
          className="action-button"
          style={{ 
            color: user.liked ? '#ff4d4f' : '#666',
            border: 'none',
            background: 'transparent'
          }}
        >
          {user.liked ? 'Liked' : 'Like'}
        </Button>,
        <Button
          key="edit"
          type="text"
          icon={<EditOutlined />}
          onClick={() => onEdit(user)}
          className="action-button"
          style={{ color: '#1890ff', border: 'none', background: 'transparent' }}
        >
          Edit
        </Button>,
        <Popconfirm
          key="delete"
          title="Delete User"
          description="Are you sure you want to delete this user?"
          onConfirm={() => onDelete(user.id)}
          okText="Yes"
          cancelText="No"
          okButtonProps={{ danger: true }}
        >
          <Button
            type="text"
            icon={<DeleteOutlined />}
            className="action-button"
            style={{ color: '#ff4d4f', border: 'none', background: 'transparent' }}
          >
            Delete
          </Button>
        </Popconfirm>
      ]}
    >
      <Space direction="vertical" size="small" style={{ width: '100%' }}>
        <div className="user-detail">
          <MailOutlined style={{ color: '#1890ff' }} />
          <Text ellipsis title={user.email}>{user.email}</Text>
        </div>
        
        <div className="user-detail">
          <PhoneOutlined style={{ color: '#52c41a' }} />
          <Text ellipsis title={user.phone}>{user.phone}</Text>
        </div>
        
        <div className="user-detail">
          <GlobalOutlined style={{ color: '#722ed1' }} />
          <Text ellipsis title={user.website}>{user.website}</Text>
        </div>
        
        <div className="user-detail">
          <HomeOutlined style={{ color: '#fa8c16' }} />
          <Text ellipsis title={`${user.address.street}, ${user.address.city}`}>
            {user.address.city}
          </Text>
        </div>
        
        <div className="user-detail">
          <BankOutlined style={{ color: '#eb2f96' }} />
          <Text ellipsis title={user.company.name}>{user.company.name}</Text>
        </div>
      </Space>
    </Card>
  );
};

export default UserCard;