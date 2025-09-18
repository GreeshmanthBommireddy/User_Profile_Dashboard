import React, { useEffect } from 'react';
import { Modal, Form, Input, Button, Row, Col, Typography } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, GlobalOutlined, HomeOutlined, BankOutlined } from '@ant-design/icons';

const { TextArea } = Input;
const { Title } = Typography;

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

interface EditUserModalProps {
  visible: boolean;
  user: User | null;
  onSave: (user: User) => void;
  onCancel: () => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ visible, user, onSave, onCancel }) => {
  const [form] = Form.useForm();

  useEffect(() => {
    if (user && visible) {
      
      form.setFieldsValue({
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone,
        website: user.website,
        street: user.address.street,
        suite: user.address.suite,
        city: user.address.city,
        zipcode: user.address.zipcode,
        company: user.company.name,
      });
    }
  }, [user, visible, form]);

  const handleSave = () => {
    form
      .validateFields()
      .then((values) => {
        if (user) {
          const updatedUser: User = {
            ...user,
            name: values.name,
            username: values.username,
            email: values.email,
            phone: values.phone,
            website: values.website,
            address: {
              street: values.street,
              suite: values.suite,
              city: values.city,
              zipcode: values.zipcode,
            },
            company: {
              name: values.company,
            },
          };
          onSave(updatedUser);
          form.resetFields();
        }
      })
      .catch((info) => {
        console.log('Form validation failed:', info);
        
      });
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={
        <div style={{ textAlign: 'center' }}>
          <Title level={4} style={{ color: 'white', margin: 0 }}>
            Edit User Profile
          </Title>
        </div>
      }
      open={visible}
      onCancel={handleCancel}
      width={600}
      className="edit-modal"
      footer={[
        <Button key="cancel" onClick={handleCancel} size="large">
          Cancel
        </Button>,
        <Button key="save" type="primary" onClick={handleSave} size="large">
          Save Changes
        </Button>,
      ]}
    >
      <Form
        form={form}
        layout="vertical"
        style={{ padding: '20px 0' }}
      >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="name"
              label="Full Name"
              rules={[{ required: true, message: 'Please enter the full name!' }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter full name"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="username"
              label="Username"
              rules={[{ required: true, message: 'Please enter the username!' }]}
            >
              <Input
                prefix={<UserOutlined />}
                placeholder="Enter username"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Please enter the email!' },
                { type: 'email', message: 'Please enter a valid email!' }
              ]}
            >
              <Input
                prefix={<MailOutlined />}
                placeholder="Enter email address"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="phone"
              label="Phone"
              rules={[{ required: true, message: 'Please enter the phone number!' }]}
            >
              <Input
                prefix={<PhoneOutlined />}
                placeholder="Enter phone number"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="website"
          label="Website"
          rules={[{ required: true, message: 'Please enter the website!' }]}
        >
          <Input
            prefix={<GlobalOutlined />}
            placeholder="Enter website URL"
            size="large"
          />
        </Form.Item>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="street"
              label="Street"
              rules={[{ required: true, message: 'Please enter the street!' }]}
            >
              <Input
                prefix={<HomeOutlined />}
                placeholder="Enter street address"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="suite"
              label="Suite"
            >
              <Input
                placeholder="Enter suite/apartment"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        <Row gutter={16}>
          <Col span={12}>
            <Form.Item
              name="city"
              label="City"
              rules={[{ required: true, message: 'Please enter the city!' }]}
            >
              <Input
                placeholder="Enter city"
                size="large"
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              name="zipcode"
              label="Zipcode"
              rules={[{ required: true, message: 'Please enter the zipcode!' }]}
            >
              <Input
                placeholder="Enter zipcode"
                size="large"
              />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item
          name="company"
          label="Company"
          rules={[{ required: true, message: 'Please enter the company name!' }]}
        >
          <Input
            prefix={<BankOutlined />}
            placeholder="Enter company name"
            size="large"
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default EditUserModal;