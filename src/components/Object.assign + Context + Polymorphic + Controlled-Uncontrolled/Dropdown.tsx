/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  createContext,
  useContext,
  useState,
  cloneElement,
  Children,
  isValidElement,
} from "react";
import type {
  ReactNode,
  ReactElement,
  ElementType,
  ComponentPropsWithoutRef,
} from "react";

type DropdownContextType = {
  isOpen: boolean;
  toggle: () => void;
  selectItem: () => void;
};

const DropdownContext = createContext<DropdownContextType | null>(null);
const useDropdown = () => {
  const ctx = useContext(DropdownContext);
  if (!ctx) throw new Error("Dropdown.* must be used inside <Dropdown>");
  return ctx;
};

// -------------------- Parent --------------------
type DropdownProps =
  | {
      open: boolean;
      onOpenChange: (open: boolean) => void;
      children: ReactNode;
    }
  | { defaultOpen?: boolean; children: ReactNode };

const Dropdown = ({ children, ...props }: DropdownProps) => {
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
        {children}
      </div>
    </DropdownContext.Provider>
  );
};

// -------------------- Subcomponents --------------------

// Trigger
type TriggerProps = { children: ReactNode; asChild?: boolean };
const Trigger = ({ children, asChild }: TriggerProps) => {
  const { toggle } = useDropdown();
  if (asChild && isValidElement(children)) {
    return cloneElement(children as ReactElement<any>, { onClick: toggle });
  }
  return <button onClick={toggle}>{children}</button>;
};

// Menu
type MenuProps = { children: ReactNode };
const Menu = ({ children }: MenuProps) => {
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
        minWidth: 120,
        marginTop: 4,
      }}
    >
      {items}
    </div>
  );
};

// Item (Polymorphic + asChild)
type ItemProps<E extends ElementType = "div"> = {
  as?: E;
  asChild?: boolean;
  children: ReactNode;
  onSelect?: () => void;
} & ComponentPropsWithoutRef<E>;

const Item = <E extends ElementType = "div">({
  as,
  asChild,
  children,
  onSelect,
  ...rest
}: ItemProps<E>) => {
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
      style={{ padding: 6, cursor: "pointer" }}
    >
      {children}
    </Tag>
  );
};

// -------------------- Attach Subcomponents --------------------
export const DropdownCompound = Object.assign(Dropdown, {
  Trigger,
  Menu,
  Item,
});
