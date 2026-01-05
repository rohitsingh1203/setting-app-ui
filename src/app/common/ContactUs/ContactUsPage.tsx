import React from "react";
import { Form, Input, Button } from "antd";

const { TextArea } = Input;

const ContactUsPage: React.FC = () => {
  const onFinish = (values: any) => {
    console.log("Form Values: ", values);
    // Handle form submission logic here
  };

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="mb-8 text-center text-4xl font-bold">Contact Us</h1>

      {/* Contact Form Section */}
      <div className="mx-auto max-w-4xl rounded-lg bg-white p-8 shadow-lg">
        <h2 className="mb-6 text-center text-2xl font-bold">Get in Touch</h2>
        <Form layout="vertical" onFinish={onFinish} className="space-y-4">
          <Form.Item
            label="Name"
            name="name"
            rules={[{ required: true, message: "Please enter your name!" }]}
          >
            <Input placeholder="Your Name" />
          </Form.Item>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please enter your email!" },
              { type: "email", message: "Please enter a valid email!" },
            ]}
          >
            <Input placeholder="Your Email" />
          </Form.Item>
          <Form.Item
            label="Subject"
            name="subject"
            rules={[{ required: true, message: "Please enter a subject!" }]}
          >
            <Input placeholder="Subject" />
          </Form.Item>
          <Form.Item
            label="Message"
            name="message"
            rules={[{ required: true, message: "Please enter your message!" }]}
          >
            <TextArea rows={4} placeholder="Your Message" />
          </Form.Item>
          <Form.Item>
            <Button type="primary" htmlType="submit" className="w-full">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </div>

      {/* Address and Map Section */}
      <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
        {/* Address Section */}
        <div className="rounded-lg bg-white p-8 shadow-lg">
          <h2 className="mb-4 text-2xl font-bold">Our Address</h2>
          <p className="mb-2 text-gray-600">123 Business Avenue</p>
          <p className="mb-2 text-gray-600">Cityville, State, 12345</p>
          <p className="mb-4 text-gray-600">Country</p>
          <p className="text-gray-600">
            <strong>Phone:</strong> +1 (234) 567-8900
          </p>
          <p className="text-gray-600">
            <strong>Email:</strong> contact@yourbusiness.com
          </p>
        </div>

        {/* Map Section */}
        <div className="overflow-hidden rounded-lg bg-white shadow-lg">
          <iframe
            title="Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434508616!2d144.95373531531594!3d-37.81720997975161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf57770df76f4e1d!2sMelbourne%20Central!5e0!3m2!1sen!2sau!4v1614076321542!5m2!1sen!2sau"
            width="100%"
            height="300"
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactUsPage;
