/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  createContext,
  useContext,
  useState,
  cloneElement,
  Children,
  isValidElement,
} from "react";
import type { ReactNode, ReactElement } from "react";

type DropdownContextType = {
  isOpen: boolean;
  toggle: () => void;
  selectItem: (value: string) => void;
};

const DropdownContext = createContext<DropdownContextType | null>(null);

function useDropdown() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Dropdown.* must be inside <Dropdown>");
  return ctx;
}

type DropdownProps =
  | {
      open: boolean;
      onOpenChange: (open: boolean) => void;
      children: ReactNode;
    }
  | {
      defaultOpen?: boolean;
      children: ReactNode;
    };

export function Dropdown5(props: DropdownProps) {
  const isControlled = (props as any).open !== undefined;
  const [internalOpen, setInternalOpen] = useState(
    (props as any).defaultOpen ?? false
  );

  const isOpen = isControlled ? (props as any).open : internalOpen;
  const toggle = () => {
    if (isControlled) {
      (props as any).onOpenChange(!isOpen);
    } else {
      setInternalOpen((prev: any) => !prev);
    }
  };

  const selectItem = () => {
    if (!isControlled) setInternalOpen(false);
  };

  return (
    <DropdownContext.Provider value={{ isOpen, toggle, selectItem }}>
      <div style={{ position: "relative", display: "inline-block" }}>
        {props.children}
      </div>
    </DropdownContext.Provider>
  );
}

// ---------- Toggle ----------
type ToggleProps = { children: ReactNode };
Dropdown5.Toggle = function Toggle({ children }: ToggleProps) {
  const { toggle } = useDropdown();
  return (
    <button onClick={toggle} style={{ padding: "6px 12px" }} className="border rounded-md cursor-pointer">
      {children}
    </button>
  );
};

// ---------- Menu ----------
type MenuProps = { children: ReactNode };
Dropdown5.Menu = function Menu({ children }: MenuProps) {
  const { isOpen, selectItem } = useDropdown();
  if (!isOpen) return null;

  // clone children to inject select handler
  const items = Children.map(children, (child) => {
    if (!isValidElement(child)) return child;
    return cloneElement(child as ReactElement<any>, { onSelect: selectItem });
  });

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
        minWidth: 120,
      }}
    >
      {items}
    </div>
  );
};

// ---------- Item ----------
type ItemProps = {
  children: ReactNode;
  onSelect?: () => void;
};

Dropdown5.Item = function Item({ children, onSelect }: ItemProps) {
  return (
    <div
      onClick={() => onSelect?.()}
      style={{ padding: "6px", cursor: "pointer", borderRadius: 4 }}
    >
      {children}
    </div>
  );
};
