import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

type DropdownContextType = {
  isOpen: boolean;
  toggle: () => void;
};

const DropdownContext = createContext<DropdownContextType | null>(null);

function useDropdown() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Dropdown.* must be used inside <Dropdown>");
  return ctx;
}

// --------------------------------
// Parent
// --------------------------------

type DropdownProps = {
  children: ReactNode;
};

export function Dropdown1({ children }: DropdownProps) {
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

// --------------------------------
// Toggle Button
// --------------------------------

type ToggleProps = {
  children: ReactNode;
};

Dropdown1.Toggle = function Toggle({ children }: ToggleProps) {
  const { toggle } = useDropdown();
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

// --------------------------------
// Menu
// --------------------------------

type MenuProps = { children: ReactNode };

Dropdown1.Menu = function Menu({ children }: MenuProps) {
  const { isOpen } = useDropdown();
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

// --------------------------------
// Item
// --------------------------------

type ItemProps = {
  children: ReactNode;
  onClick?: () => void;
};

Dropdown1.Item = function Item({ children, onClick }: ItemProps) {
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
