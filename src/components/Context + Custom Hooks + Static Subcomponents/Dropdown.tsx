/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

// =====================================================
// Context
// =====================================================

type DropdownContextType = {
  isOpen: boolean;
  toggle: () => void;
};

const DropdownContext = createContext<DropdownContextType | null>(null);

export function useDropdownContext() {
  const ctx = useContext(DropdownContext);
  if (!ctx)
    throw new Error("Dropdown components must be used inside <Dropdown>");
  return ctx;
}

// =====================================================
// Custom Hooks
// =====================================================

// مدیریت رفتار Toggle
export function useDropdownToggle() {
  const { toggle } = useDropdownContext();
  return { toggle };
}

// مدیریت وضعیت منو
export function useDropdownMenu() {
  const { isOpen } = useDropdownContext();
  return { isOpen };
}

// =====================================================
// Parent
// =====================================================

type DropdownProps = {
  children: ReactNode;
};

export function Dropdown2({ children }: DropdownProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((v) => !v);

  return (
    <DropdownContext.Provider value={{ isOpen, toggle }}>
      <div style={{ position: "relative", display: "inline-block" }}>
        {children}
      </div>
    </DropdownContext.Provider>
  );
}

// =====================================================
// Toggle Component
// =====================================================

type ToggleProps = { children: ReactNode };

Dropdown2.Toggle = function Toggle({ children }: ToggleProps) {
  const { toggle } = useDropdownToggle();

  return (
    <button
      onClick={toggle}
      style={{ padding: "6px 12px" }}
      className="border rounded-md cursor-pointer"
    >
      {children}
    </button>
  );
};

// =====================================================
// Menu Component
// =====================================================

type MenuProps = { children: ReactNode };

Dropdown2.Menu = function Menu({ children }: MenuProps) {
  const { isOpen } = useDropdownMenu();

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "100%",
        background: "#fff",
        border: "1px solid #ccc",
        borderRadius: 4,
        padding: 8,
        marginTop: 4,
        minWidth: 120,
      }}
    >
      {children}
    </div>
  );
};

// =====================================================
// Item Component
// =====================================================

type ItemProps = {
  children: ReactNode;
  onClick?: () => void;
};

Dropdown2.Item = function Item({ children, onClick }: ItemProps) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: "6px",
        cursor: "pointer",
        borderRadius: 4,
      }}
    >
      {children}
    </div>
  );
};
