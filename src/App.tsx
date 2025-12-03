import { useState } from "react";

import { Dropdown2 } from "./components/Context + Custom Hooks + Static Subcomponents/Dropdown";
import { Dropdown1 } from "./components/Context + Static Subcomponents/Dropdown";
import { Dropdown3 } from "./components/Controlled Uncontrolled/Dropdown";
import { Dropdown4 } from "./components/Controlled Component Parent/Dropdown";
import { Dropdown5 } from "./components/brid - Ultra-Advanced: Controlled + Uncontrolled + Clone + Internal State/Dropdown";
import { Dropdown6 } from "./components/Compound + Polymorphic Components/Dropdown";
import { Dropdown7 } from "./components/Compound + Slots + Polymorphic + Controlled-Uncontrolled/Dropdown";
import { DropdownCompound } from "./components/Object.assign + Context + Polymorphic + Controlled-Uncontrolled/Dropdown";

export default function App() {
  const [open, setOpen] = useState(false);
  const [open1, setOpen1] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="min-h-screen p-16 transition-colors duration-300" dir="rtl">
      {/* ---------------------- جدول ویژگی‌ها ---------------------- */}
      <table className="w-full max-w-7xl border border-gray-300 mb-12">
        <thead className="bg-gray-100">
          <tr>
            <th>مرحله</th>
            <th>روش</th>
            <th>ویژگی اصلی</th>
            <th>Controlled / Uncontrolled</th>
            <th>مزایا</th>
            <th>معایب</th>
            <th>مثال کوتاه</th>
          </tr>
        </thead>
        <tbody>
          {/* Rows برای Dropdown1 تا Dropdown7 */}
          <tr>
            <td>1</td>
            <td>Context + Static Subcomponents</td>
            <td>ساده‌ترین روش، Subcomponent ها static هستند</td>
            <td>Uncontrolled</td>
            <td>ساده، فهم راحت</td>
            <td>کم انعطاف، سخت توسعه</td>
            <td>
              &lt;Dropdown&gt;&lt;Toggle/&gt;&lt;Menu/&gt;&lt;/Dropdown&gt;
            </td>
          </tr>
          <tr>
            <td>2</td>
            <td>Context + Custom Hooks + Static Children</td>
            <td>تفکیک منطق با Hook اختصاصی</td>
            <td>Uncontrolled</td>
            <td>کد ساخت‌یافته‌تر، قابل تست‌تر</td>
            <td>هنوز کنترل بیرونی ندارد</td>
            <td>مانند مرحله 1 ولی با Hook داخلی</td>
          </tr>
          <tr>
            <td>3</td>
            <td>Controlled / Uncontrolled Hybrid</td>
            <td>State داخلی + مقدار پیش‌فرض</td>
            <td>Hybrid</td>
            <td>انعطاف، والد می‌تواند initial state بدهد</td>
            <td>تزریق props به children سخت‌تر</td>
            <td>&lt;Dropdown defaultOpen&gt;...&lt;/Dropdown&gt;</td>
          </tr>
          <tr>
            <td>4</td>
            <td>Fully Controlled</td>
            <td>همه state ها از والد کنترل می‌شوند</td>
            <td>Controlled</td>
            <td>پیش‌بینی‌پذیری بالا، فرم‌ها، Redux/Zustand</td>
            <td>نیاز به state در والد، کمی پیچیده‌تر</td>
            <td>
              {`<Dropdown isOpen={open} onOpenChange={setOpen}>
              </Dropdown>`}
            </td>
          </tr>
          <tr>
            <td>5</td>
            <td>Controlled + Uncontrolled + CloneElement</td>
            <td>ترکیب حالت کنترل‌شده و داخلی + تزریق props با cloneElement</td>
            <td>Hybrid</td>
            <td>انعطاف زیاد، auto-close، توسعه‌پذیر</td>
            <td>پیچیده‌تر، نیاز به cloneElement</td>
            <td>&lt;Dropdown defaultOpen&gt;...&lt;/Dropdown&gt;</td>
          </tr>
          <tr>
            <td>6</td>
            <td>Compound + Polymorphic Components</td>
            <td>هر Subcomponent می‌تواند prop as داشته باشد</td>
            <td>Hybrid</td>
            <td>API flexible، مناسب Design System، type-safe</td>
            <td>پیچیدگی TypeScript، cloneElement</td>
            <td>
              &lt;Dropdown.Item as="a"
              href="/profile"&gt;Profile&lt;/Dropdown.Item&gt;
            </td>
          </tr>
          <tr>
            <td>7</td>
            <td>Slots + Full UI Library Architecture</td>
            <td>Radix UI style: asChild, Slot-based, full flexibility</td>
            <td>Hybrid</td>
            <td>حرفه‌ای، Design System-ready، asChild, ARIA-ready</td>
            <td>پیچیده، نیاز به یادگیری API</td>
            <td>
              &lt;Dropdown.Trigger
              asChild&gt;&lt;CustomButton/&gt;&lt;/Dropdown.Trigger&gt;
            </td>
          </tr>
        </tbody>
      </table>

      {/* ---------------------- Dropdown ها با عنوان و توضیح ---------------------- */}
      <div className="container mx-auto p-6 max-w-6xl space-y-12">
        {/* ---------- Dropdown1 ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Context + Static Subcomponents
          </h2>
          <Dropdown1>
            <Dropdown1.Toggle>Menu</Dropdown1.Toggle>
            <Dropdown1.Menu>
              <Dropdown1.Item onClick={() => alert("Profile clicked")}>
                Profile
              </Dropdown1.Item>
              <Dropdown1.Item onClick={() => alert("Logout clicked")}>
                Logout
              </Dropdown1.Item>
            </Dropdown1.Menu>
          </Dropdown1>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>ساده‌ترین روش، Subcomponent ها static هستند</li>
            <li>Uncontrolled</li>
            <li>ساده، فهم راحت</li>
            <li>کم انعطاف، سخت توسعه</li>
          </ul>
        </div>

        {/* ---------- Dropdown2 ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Context + Custom Hooks + Static Children
          </h2>
          <Dropdown2>
            <Dropdown2.Toggle>Menu</Dropdown2.Toggle>
            <Dropdown2.Menu>
              <Dropdown2.Item onClick={() => console.log("Profile")}>
                Profile
              </Dropdown2.Item>
              <Dropdown2.Item onClick={() => console.log("Logout")}>
                Logout
              </Dropdown2.Item>
            </Dropdown2.Menu>
          </Dropdown2>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>تفکیک منطق با Hook اختصاصی</li>
            <li>Uncontrolled</li>
            <li>کد ساخت‌یافته‌تر، قابل تست‌تر</li>
            <li>هنوز کنترل بیرونی ندارد</li>
          </ul>
        </div>

        {/* ---------- Dropdown3 ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Controlled / Uncontrolled Hybrid
          </h2>
          <div className="flex gap-10">
            <Dropdown3 defaultOpen>
              <Dropdown3.Toggle>Menu</Dropdown3.Toggle>
              <Dropdown3.Menu>
                <Dropdown3.Item>Profile</Dropdown3.Item>
                <Dropdown3.Item>Logout</Dropdown3.Item>
              </Dropdown3.Menu>
            </Dropdown3>

            <Dropdown3 open={open} onOpenChange={setOpen}>
              <Dropdown3.Toggle>Menu</Dropdown3.Toggle>
              <Dropdown3.Menu>
                <Dropdown3.Item>Settings</Dropdown3.Item>
                <Dropdown3.Item>Logout</Dropdown3.Item>
              </Dropdown3.Menu>
            </Dropdown3>
          </div>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>State داخلی + مقدار پیش‌فرض</li>
            <li>Hybrid</li>
            <li>انعطاف، والد می‌تواند initial state بدهد</li>
            <li>تزریق props به children سخت‌تر</li>
          </ul>
        </div>

        {/* ---------- Dropdown4 ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">Fully Controlled</h2>
          <Dropdown4
            isOpen={open1}
            selected={selected}
            onToggle={() => setOpen1(!open1)}
            onSelect={(v) => {
              setSelected(v);
              setOpen1(false);
            }}
          >
            <Dropdown4.Button>انتخاب کنید</Dropdown4.Button>
            <Dropdown4.Menu>
              <Dropdown4.Item value="apple">سیب</Dropdown4.Item>
              <Dropdown4.Item value="banana">موز</Dropdown4.Item>
              <Dropdown4.Item value="orange">پرتقال</Dropdown4.Item>
            </Dropdown4.Menu>
          </Dropdown4>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>همه state ها از والد کنترل می‌شوند</li>
            <li>Controlled</li>
            <li>پیش‌بینی‌پذیری بالا، فرم‌ها، Redux/Zustand</li>
            <li>نیاز به state در والد، کمی پیچیده‌تر</li>
          </ul>
        </div>

        {/* ---------- Dropdown5 ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Controlled + Uncontrolled + CloneElement
          </h2>
          <Dropdown5 defaultOpen>
            <Dropdown5.Toggle>Menu</Dropdown5.Toggle>
            <Dropdown5.Menu>
              <Dropdown5.Item>Profile</Dropdown5.Item>
              <Dropdown5.Item>Logout</Dropdown5.Item>
            </Dropdown5.Menu>
          </Dropdown5>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>ترکیب حالت کنترل‌شده و داخلی + تزریق props با cloneElement</li>
            <li>Hybrid</li>
            <li>انعطاف زیاد، auto-close، توسعه‌پذیر</li>
            <li>پیچیده‌تر، نیاز به cloneElement</li>
          </ul>
        </div>

        {/* ---------- Dropdown6 ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Compound + Polymorphic Components
          </h2>
          <Dropdown6>
            <Dropdown6.Toggle>Menu</Dropdown6.Toggle>
            <Dropdown6.Menu>
              <Dropdown6.Item as="a" href="#profile">
                Profile
              </Dropdown6.Item>
              <Dropdown6.Item as="button" onClick={() => alert("Logout")}>
                Logout
              </Dropdown6.Item>
            </Dropdown6.Menu>
          </Dropdown6>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>هر Subcomponent می‌تواند prop as داشته باشد</li>
            <li>Hybrid</li>
            <li>API flexible، مناسب Design System، type-safe</li>
            <li>پیچیدگی TypeScript، cloneElement</li>
          </ul>
        </div>

        {/* ---------- Dropdown7 ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Slots + Full UI Library Architecture
          </h2>
          <Dropdown7 defaultOpen>
            <Dropdown7.Trigger asChild>
              <button className="border rounded-md cursor-pointer px-4 py-2">
                Menu
              </button>
            </Dropdown7.Trigger>

            <Dropdown7.Menu>
              <Dropdown7.Item asChild>
                <a href="/profile">Profile</a>
              </Dropdown7.Item>
              <Dropdown7.Item asChild>
                <button onClick={() => console.log("Logout")}>Logout</button>
              </Dropdown7.Item>
            </Dropdown7.Menu>
          </Dropdown7>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>Radix UI style: asChild, Slot-based, full flexibility</li>
            <li>Hybrid</li>
            <li>حرفه‌ای، Design System-ready، asChild, ARIA-ready</li>
            <li>پیچیده، نیاز به یادگیری API</li>
          </ul>
        </div>

        {/* ---------- DropdownCompound ---------- */}
        <div>
          <h2 className="text-xl font-bold mb-2">
            Object.assign + Context + Polymorphic + Controlled-Uncontrolled
          </h2>
          <DropdownCompound defaultOpen>
            <DropdownCompound.Trigger asChild>
              <button className="border rounded-md cursor-pointer px-4 py-2">
                Menu
              </button>
            </DropdownCompound.Trigger>

            <DropdownCompound.Menu>
              <DropdownCompound.Item asChild>
                <a href="/profile">Profile</a>
              </DropdownCompound.Item>
            </DropdownCompound.Menu>
          </DropdownCompound>
          <ul className="list-disc list-inside mt-2 text-gray-700">
            <li>
              Object.assign + Context + Polymorphic + Controlled-Uncontrolled
            </li>
            <li>Hybrid</li>
            <li>انعطاف زیاد، مناسب Design System</li>
            <li>پیچیده، نیاز به یادگیری API</li>
          </ul>
        </div>
      </div>

      <h2> روش های دیگر</h2>
      <table data-start="2241" data-end="2748">
        <thead data-start="2241" data-end="2276">
          <tr data-start="2241" data-end="2276">
            <th data-start="2241" data-end="2247" data-col-size="sm">
              روش
            </th>
            <th data-start="2247" data-end="2260" data-col-size="sm">
              مناسب برای
            </th>
            <th data-start="2260" data-end="2267" data-col-size="sm">
              مزیت
            </th>
            <th data-start="2267" data-end="2276" data-col-size="sm">
              معایب
            </th>
          </tr>
        </thead>
        <tbody data-start="2313" data-end="2748">
          <tr data-start="2313" data-end="2407">
            <td data-start="2313" data-end="2344" data-col-size="sm">
              Compound Component + Context
            </td>
            <td data-col-size="sm" data-start="2344" data-end="2373">
              UI Library / Design System
            </td>
            <td data-col-size="sm" data-start="2373" data-end="2394">
              flexible, scalable
            </td>
            <td data-col-size="sm" data-start="2394" data-end="2407">
              پیچیده‌تر
            </td>
          </tr>
          <tr data-start="2408" data-end="2474">
            <td data-start="2408" data-end="2423" data-col-size="sm">
              Render Props
            </td>
            <td data-col-size="sm" data-start="2423" data-end="2443">
              کنترل دقیق در JSX
            </td>
            <td data-col-size="sm" data-start="2443" data-end="2462">
              flexible, inline
            </td>
            <td data-col-size="sm" data-start="2462" data-end="2474">
              JSX شلوغ
            </td>
          </tr>
          <tr data-start="2475" data-end="2520">
            <td data-start="2475" data-end="2481" data-col-size="sm">
              HOC
            </td>
            <td data-col-size="sm" data-start="2481" data-end="2494">
              پروژه کوچک
            </td>
            <td data-col-size="sm" data-start="2494" data-end="2501">
              ساده
            </td>
            <td data-col-size="sm" data-start="2501" data-end="2520">
              ترکیب ویژگی سخت
            </td>
          </tr>
          <tr data-start="2521" data-end="2600">
            <td data-start="2521" data-end="2531" data-col-size="sm">
              Portals
            </td>
            <td data-col-size="sm" data-start="2531" data-end="2549">
              Overlay / modal
            </td>
            <td data-col-size="sm" data-start="2549" data-end="2571">
              جلوگیری از clipping
            </td>
            <td data-col-size="sm" data-start="2571" data-end="2600">
              مدیریت focus/event سخت‌تر
            </td>
          </tr>
          <tr data-start="2601" data-end="2692">
            <td data-start="2601" data-end="2617" data-col-size="sm">
              State Machine
            </td>
            <td data-col-size="sm" data-start="2617" data-end="2648">
              پروژه پیچیده با keyboard nav
            </td>
            <td data-col-size="sm" data-start="2648" data-end="2677">
              deterministic, predictable
            </td>
            <td data-col-size="sm" data-start="2677" data-end="2692">
              یادگیری سخت
            </td>
          </tr>
          <tr data-start="2693" data-end="2748">
            <td data-start="2693" data-end="2704" data-col-size="sm">
              CSS-Only
            </td>
            <td data-col-size="sm" data-start="2704" data-end="2714">
              UI ساده
            </td>
            <td data-col-size="sm" data-start="2714" data-end="2729">
              سبک، بدون JS
            </td>
            <td data-col-size="sm" data-start="2729" data-end="2748">
              محدود، کنترل کم
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
