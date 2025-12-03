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
  if (!ctx) throw new Error("Dropdown.* must be inside <Dropdown>");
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

export function Dropdown6(props: DropdownProps) {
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

// -------------------- Toggle --------------------

type ToggleProps = { children: ReactNode };
Dropdown6.Toggle = function Toggle({ children }: ToggleProps) {
  const { toggle } = useDropdown();
  return (
    <button onClick={toggle} style={{ padding: "6px 12px" }} className="border rounded-md cursor-pointer">
      {children}
    </button>
  );
};

// -------------------- Menu --------------------

type MenuProps = { children: ReactNode };
Dropdown6.Menu = function Menu({ children }: MenuProps) {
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
      }}
    >
      {items}
    </div>
  );
};

// -------------------- Polymorphic Item --------------------

type ItemProps<E extends React.ElementType = "div"> = {
  as?: E;
  children: ReactNode;
  onSelect?: () => void;
} & React.ComponentPropsWithoutRef<E>;

Dropdown6.Item = function Item<E extends React.ElementType = "div">({
  as,
  children,
  onSelect,
  ...rest
}: ItemProps<E>) {
  const Tag = as || "div";
  const { selectItem } = useDropdown();

  const handleClick = () => {
    onSelect?.();
    selectItem();
  };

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
