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
  selectItem: () => void;
};

const DropdownContext = createContext<DropdownContextType | null>(null);

function useDropdown() {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Dropdown.* must be used inside <Dropdown>");
  return ctx;
}

// -------------------- Parent --------------------

type DropdownProps =
  | {
      open: boolean;
      onOpenChange: (open: boolean) => void;
      children: ReactNode;
    }
  | { defaultOpen?: boolean; children: ReactNode };

export function Dropdown7(props: DropdownProps) {
  const isControlled = (props as any).open !== undefined;
  const [internalOpen, setInternalOpen] = useState(
    (props as any).defaultOpen ?? false
  );

  const isOpen = isControlled ? (props as any).open : internalOpen;

  const toggle = () => {
    if (isControlled) (props as any).onOpenChange(!isOpen);
    else setInternalOpen((prev: any) => !prev);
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

// -------------------- Slots / Trigger --------------------
type DropdownTriggerProps = { children: ReactNode; asChild?: boolean };
Dropdown7.Trigger = function Trigger({
  children,
  asChild,
}: DropdownTriggerProps) {
  const { toggle } = useDropdown();
  if (asChild && isValidElement(children)) {
    return cloneElement(children as ReactElement<any>, { onClick: toggle });
  }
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

// -------------------- Menu Slot --------------------
type DropdownMenuProps = { children: ReactNode };
Dropdown7.Menu = function Menu({ children }: DropdownMenuProps) {
  const { isOpen, selectItem } = useDropdown();
  if (!isOpen) return null;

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
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      {items}
    </div>
  );
};

// -------------------- Item (Polymorphic / asChild) --------------------
type DropdownItemProps<E extends React.ElementType = "div"> = {
  as?: E;
  asChild?: boolean;
  children: ReactNode;
  onSelect?: () => void;
} & React.ComponentPropsWithoutRef<E>;

Dropdown7.Item = function Item<E extends React.ElementType = "div">({
  as,
  asChild,
  children,
  onSelect,
  ...rest
}: DropdownItemProps<E>) {
  const Tag = as || "div";
  const { selectItem } = useDropdown();

  const handleClick = () => {
    onSelect?.();
    selectItem();
  };

  if (asChild && isValidElement(children)) {
    return cloneElement(children as ReactElement<any>, {
      onClick: handleClick,
    });
  }

  return (
    <Tag
      {...rest}
      onClick={handleClick}
      style={{ padding: "6px", cursor: "pointer", borderRadius: 4 }}
    >
      {children}
    </Tag>
  );
};
