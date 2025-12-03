import { createContext, useContext, useState, useCallback } from "react";

import type { ReactNode } from "react";

// =====================================================
// Context
// =====================================================

type DropdownContextType = {
  isOpen: boolean;
  toggle: () => void;
};

const DropdownContext = createContext<DropdownContextType | null>(null);

function useDropdownContext() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Use inside <Dropdown>");
  return ctx;
}

// =====================================================
// Parent (Controlled + Uncontrolled)
// =====================================================

type DropdownProps =
  | {
      open: boolean;
      onOpenChange: (value: boolean) => void;
      defaultOpen?: never;
      children: ReactNode;
    }
  | {
      open?: never;
      onOpenChange?: never;
      defaultOpen?: boolean;
      children: ReactNode;
    };

export function Dropdown3(props: DropdownProps) {
  const isControlled = props.open !== undefined;

  const [internal, setInternal] = useState(props.defaultOpen ?? false);

  const isOpen = isControlled ? props.open : internal;

  const toggle = useCallback(() => {
    if (isControlled) {
      props.onOpenChange?.(!props.open);
    } else {
      setInternal((prev) => !prev);
    }
  }, [isControlled, props]);

  return (
    <DropdownContext.Provider value={{ isOpen, toggle }}>
      <div style={{ position: "relative", display: "inline-block" }}>
        {props.children}
      </div>
    </DropdownContext.Provider>
  );
}

// =====================================================
// Toggle Component
// =====================================================

type ToggleProps = { children: ReactNode };

Dropdown3.Toggle = function Toggle({ children }: ToggleProps) {
  const { toggle } = useDropdownContext();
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

Dropdown3.Menu = function Menu({ children }: MenuProps) {
  const { isOpen } = useDropdownContext();

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: "100%",
        background: "#fff",
        border: "1px solid #ccc",
        padding: 8,
        borderRadius: 4,
        marginTop: 4,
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

Dropdown3.Item = function Item({ children, onClick }: ItemProps) {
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
