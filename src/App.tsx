import React, { useState, useEffect } from 'react';
import { Row, Col, Typography, message } from 'antd';
import axios from 'axios';
import UserCard from './components/UserCard';
import LoadingSpinner from './components/LoadingSpinner';
import EditUserModal from './components/EditUserModal';
import './index.css';

const { Title, Text } = Typography;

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

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [editModalVisible, setEditModalVisible] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      
      const usersWithLikes = response.data.map((user: User) => ({
        ...user,
        liked: false
      }));
      setUsers(usersWithLikes);
      
    } catch (error) {
      console.error('Error fetching users:', error);
      // TODO: Add retry mechanism for failed API calls
      message.error('Failed to load users. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = (userId: number) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === userId ? { ...user, liked: !user.liked } : user
      )
    );
    // TODO: Add analytics tracking for like/unlike actions
    const user = users.find(u => u.id === userId);
    // console.log(`User ${user?.name} ${user?.liked ? 'unliked' : 'liked'}`); // Debug log
  };

  const handleEdit = (user: User) => {
    setSelectedUser(user);
    setEditModalVisible(true);
  };

  const handleSave = (updatedUser: User) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === updatedUser.id ? updatedUser : user
      )
    );
    setEditModalVisible(false);
    setSelectedUser(null);
    message.success('Profile updated successfully!');
  };

  const handleDelete = (userId: number) => {
    const user = users.find(u => u.id === userId);
    // TODO: Add confirmation dialog with user details
    // TODO: Implement soft delete instead of hard delete
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    message.success('User deleted successfully!');
  };

  const handleCancel = () => {
    setEditModalVisible(false);
    setSelectedUser(null);
  };

  return (
    <div className="user-profiles-app">
      {/* Header Section */}
      <header className="app-header">
        <Title level={1} className="app-title" style={{ color: 'white', margin: 0 }}>
          User Profiles Dashboard
        </Title>
        <Text className="app-subtitle">
          Manage user profiles with ease
        </Text>
      </header>

      {/* Main Content */}
      <div style={{ padding: '0 24px', maxWidth: '1200px', margin: '0 auto' }}>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <Row gutter={[24, 24]} justify="center">
            {users.map(user => (
              <Col 
                key={user.id}
                xs={24}
                sm={12}
                md={8}
                lg={6}
                xl={6}
              >
                <UserCard
                  user={user}
                  onLike={handleLike}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </Col>
            ))}
          </Row>
        )}
      </div>

      {/* Edit Modal */}
      <EditUserModal
        visible={editModalVisible}
        user={selectedUser}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
};

export default App;