import "./LayoutHeader.css";
import { FC, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, Drawer, Button, MenuProps } from "antd";
import {
  MenuOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined,
  TeamOutlined,
  AppstoreOutlined,
  ReadOutlined,
  UserAddOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import LOGO_ICON from "@assets/cognisp.svg";

const items: MenuProps["items"] = [
  {
    label: "Home",
    key: "home",
    icon: <HomeOutlined />,
  },
  {
    label: "Who We Are",
    key: "whoweare",
    icon: <TeamOutlined />,
    children: [
      {
        label: "About Us",
        key: "aboutus",
        icon: <ReadOutlined />,
      },
      {
        label: "Contact Us",
        key: "contactus",
        icon: <UserAddOutlined />,
      },
    ],
  },
  {
    label: "What We Do",
    key: "whatwedo",
    icon: <AppstoreOutlined />,
    children: [
      {
        label: "Business Development",
        key: "business-development",
      },
      {
        label: "Resource Outsourcing",
        key: "resourceoutsourcing",
      },
    ],
  },
  {
    label: "Insights",
    key: "insights",
    icon: <ReadOutlined />,
    children: [
      {
        label: "News",
        key: "news",
      },
      {
        label: "Blog",
        key: "blog",
      },
    ],
  },
  { label: "Hire Talents", key: "hiretalent", icon: <UserAddOutlined /> },
  { label: "Technologies", key: "technologies", icon: <ToolOutlined /> },
  { label: "Careers", key: "careers", icon: <TeamOutlined /> },
];

const LayoutHeader: FC = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  const onClick: MenuProps["onClick"] = (e) => {
    // routing logic
    if (e.key === "aboutus") return navigate("/aboutus");
    if (e.key === "home") return navigate("/home");
    if (e.key === "contactus") return navigate("/contactus");
    if (e.key === "hiretalent") return navigate("/hiretalent");
    if (e.key === "technologies") return navigate("/technologies");
    if (e.key === "careers") return navigate("/career");
    if (e.key === "news") return navigate("/news");
    if (e.key === "business-development")
      return navigate("/business-development");
    if (e.key === "blog") return navigate("/comingsoon");
    // default
    navigate("/comingsoon");
    setDrawerOpen(false);
  };

  return (
    <>
      {/* Mobile top bar (shows logo + hamburger) */}
      <div className="cognisp-mobile-topbar flex items-center justify-between bg-blue-600 px-3 py-2 text-white md:hidden">
        <a href="/" className="flex items-center gap-2">
          <img src={LOGO_ICON} alt="Logo" className="h-10 w-10" />
          <span className="font-bold">Cognisp</span>
        </a>
        <Button
          type="text"
          className="text-white"
          icon={<MenuOutlined />}
          onClick={() => setDrawerOpen(true)}
        />
      </div>

      {/* Desktop sidebar */}
      <aside
        className={`cognisp-sidebar-container mt-[5px] hidden flex-col bg-blue-600 text-white transition-all duration-200 md:flex ${
          collapsed ? "w-18" : "w-64"
        }`}
        style={{ minHeight: 0 }}
      >
        <div className="flex items-center justify-between p-3">
          <div className="flex items-center gap-2">
            <img
              src={LOGO_ICON}
              alt="logo"
              className={`h-10 w-10 ${collapsed ? "mx-auto" : ""}`}
            />
            {!collapsed && <span className="font-bold">Cognisp</span>}
          </div>
          <Button
            type="text"
            className="text-white"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed((s) => !s)}
          />
        </div>

        <div className="flex-1 overflow-auto">
          <Menu
            onClick={onClick}
            mode="inline"
            inlineCollapsed={collapsed}
            items={items}
            theme="dark"
            className="cognisp-sidebar-menu border-none bg-blue-600 text-white"
          />
        </div>
      </aside>

      {/* Drawer for mobile */}
      <Drawer
        className="cognisp-drawer"
        placement="left"
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
      >
        <div className="flex items-center justify-between bg-blue-600 px-4 py-3 text-white">
          <div className="flex items-center gap-2">
            <img src={LOGO_ICON} alt="logo" className="h-10 w-10" />
            <span className="font-bold">Cognisp</span>
          </div>
          <Button
            type="text"
            className="text-white"
            onClick={() => setDrawerOpen(false)}
          >
            Close
          </Button>
        </div>
        <Menu
          onClick={onClick}
          mode="inline"
          items={items}
          className="cognisp-sidebar-menu h-full bg-blue-600 text-white "
        />
      </Drawer>
    </>
  );
};

export default LayoutHeader;
