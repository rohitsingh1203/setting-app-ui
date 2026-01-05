import React from "react";
import { Card, Avatar, Badge } from "antd";

interface OfferCardProps {
  icon: string;
  title: string;
  description: string;
  count: number;
}

const OfferCard: React.FC<OfferCardProps> = ({
  icon,
  title,
  description,
  count,
}) => {
  return (
    <Badge count={count} offset={[-10, 10]} size="default">
      <Card
        hoverable
        className="w-72 rounded-lg bg-white text-center shadow-lg"
        style={{ borderRadius: 18, boxShadow: "0 8px 28px rgba(0,0,0,0.08)" }}
      >
        <div className="mb-4 flex justify-center">
          <Avatar
            src={icon}
            alt={title}
            size={64}
            style={{ backgroundColor: "#f0f2f5", border: "2px solid #eee" }}
          />
        </div>
        <h3 className="mb-2 text-lg font-bold">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </Card>
    </Badge>
  );
};

const offers = [
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
    title: "Cloud Solutions",
    description:
      "Leverage the power of cloud computing to scale your business with ease.",
    count: 18,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/2620/2620406.png",
    title: "Data Analytics",
    description:
      "Transform data into actionable insights for better decision-making.",
    count: 31,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/4478/4478859.png",
    title: "AI & Machine Learning",
    description:
      "Implement AI solutions to automate processes and gain a competitive edge.",
    count: 10,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
    title: "Cybersecurity",
    description:
      "Protect your digital assets with advanced security solutions.",
    count: 22,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/128/2721/2721293.png",
    title: "DevOps",
    description:
      "Streamline your software development lifecycle with DevOps practices.",
    count: 40,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1216/1216733.png",
    title: "IoT Solutions",
    description:
      "Connect and manage devices seamlessly with our IoT solutions.",
    count: 14,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3011/3011270.png",
    title: "Web Development",
    description: "Modern and scalable websites built for performance.",
    count: 27,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3063/3063825.png",
    title: "Mobile Apps",
    description: "Engaging mobile experiences on iOS and Android.",
    count: 45,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/2799/2799920.png",
    title: "Blockchain",
    description: "Secure and transparent blockchain solutions.",
    count: 7,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1055/1055687.png",
    title: "UI/UX Design",
    description: "User-centered, beautiful and intuitive designs.",
    count: 23,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/201/201818.png",
    title: "AR/VR Development",
    description: "Immersive augmented and virtual reality solutions.",
    count: 11,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/4248/4248443.png",
    title: "QA & Testing",
    description: "Ensure quality with automated and manual testing.",
    count: 16,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3541/3541871.png",
    title: "API Integration",
    description: "Connect systems and services seamlessly.",
    count: 20,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/599/599305.png",
    title: "Digital Marketing",
    description: "Grow your business with cutting-edge digital strategies.",
    count: 34,
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3523/3523887.png",
    title: "Support & Maintenance",
    description: "Reliable support for your digital assets.",
    count: 9,
  },
];

const TechPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="mb-8 text-center text-4xl font-bold">What We Offer</h1>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
        {offers.map((offer, index) => (
          <OfferCard
            key={index}
            icon={offer.icon}
            title={offer.title}
            description={offer.description}
            count={offer.count}
          />
        ))}
      </div>
    </div>
  );
};

export default TechPage;
