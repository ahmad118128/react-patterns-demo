// components/Tabs.tsx
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type TabsContextType = {
  activeTab: string;
  setActiveTab: (id: string) => void;
};

const TabsContext = createContext<TabsContextType | undefined>(undefined);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) throw new Error("Tabs components must be used within Tabs");
  return context;
};

type TabsProps = {
  children: ReactNode;
  defaultTab: string;
};

export const Tabs = ({ children, defaultTab }: TabsProps) => {
  const [activeTab, setActiveTab] = useState(defaultTab);

  return (
    <TabsContext value={{ activeTab, setActiveTab }}>
      <div className="w-full">{children}</div>
    </TabsContext>
  );
};

export const TabList = ({ children }: { children: ReactNode }) => (
  <div className="flex border-b">{children}</div>
);

export const Tab = ({ id, children }: { id: string; children: ReactNode }) => {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === id;

  return (
    <button
      onClick={() => setActiveTab(id)}
      className={`px-6 py-3 ${
        isActive ? "border-b-2 border-blue-500 text-blue-600" : "text-gray-600"
      }`}
    >
      {children}
    </button>
  );
};

export const TabPanel = ({
  id,
  children,
}: {
  id: string;
  children: ReactNode;
}) => {
  const { activeTab } = useTabs();
  if (activeTab !== id) return null;

  return <div className="p-6">{children}</div>;
};

// نحوه استفاده:
<Tabs defaultTab="profile">
  <TabList>
    <Tab id="profile">پروفایل</Tab>
    <Tab id="settings">تنظیمات</Tab>
  </TabList>
  <TabPanel id="profile">محتوای پروفایل</TabPanel>
  <TabPanel id="settings">محتوای تنظیمات</TabPanel>
</Tabs>;
