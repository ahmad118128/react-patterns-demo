// Dropdown.tsx
import { createContext, useContext } from "react";
import type { ReactNode } from "react";

type DropdownContextType = {
  isOpen: boolean;
  selected: string | null;
  onToggle: () => void;
  onSelect: (value: string) => void;
};

const DropdownContext = createContext<DropdownContextType | null>(null);

function useDropdown() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Dropdown subcomponents must be inside <Dropdown>");
  return ctx;
}

type DropdownProps = {
  isOpen: boolean;
  selected: string | null;
  onToggle: () => void;
  onSelect: (value: string) => void;
  children: ReactNode;
};

export function Dropdown4({
  isOpen,
  selected,
  onToggle,
  onSelect,
  children,
}: DropdownProps) {
  return (
    <DropdownContext.Provider value={{ isOpen, selected, onToggle, onSelect }}>
      <div className="relative inline-block">{children}</div>
    </DropdownContext.Provider>
  );
}

// ---------- Button ----------
function Button({ children }: { children: ReactNode }) {
  const { onToggle, selected } = useDropdown();
  return (
    <button
      onClick={onToggle}
      className="px-3 py-2 border rounded w-40 text-left bg-white"
    >
      {selected || children}
    </button>
  );
}

// ---------- Menu ----------
function Menu({ children }: { children: ReactNode }) {
  const { isOpen } = useDropdown();
  if (!isOpen) return null;

  return (
    <div className="absolute left-0 mt-1 border rounded bg-white shadow w-40">
      {children}
    </div>
  );
}

// ---------- Item ----------
function Item({ value, children }: { value: string; children: ReactNode }) {
  const { onSelect } = useDropdown();
  return (
    <div
      onClick={() => onSelect(value)}
      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
    >
      {children}
    </div>
  );
}

// attach subcomponents
Dropdown4.Button = Button;
Dropdown4.Menu = Menu;
Dropdown4.Item = Item;
