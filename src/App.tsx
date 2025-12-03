import {
  Tab,
  TabList,
  TabPanel,
  Tabs,
} from "./components/Compound Components Pattern/Tabs";
import { UserListContainer } from "./components/Container Presentational Pattern/UserListContainer";
import { Dashboard } from "./components/Dashboard";
import { LoginButton } from "./components/LoginButton";
import { MouseTracker } from "./components/Render Props Pattern/MouseTracker";
import { CounterWithReducer } from "./components/State Reducer Pattern/CounterWithReducer";
import { useTheme } from "./context/useTheme";
import { withAuth } from "./Higher-Order Component (HOC) Pattern/withAuth";

const ProtectedDashboard = withAuth(Dashboard);

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      <div className="container mx-auto p-6 max-w-6xl">
        <header className="text-center py-10">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            ۷ دیزاین پترن React + TypeScript
          </h1>
          <p className="text-xl mt-4 text-gray-600 dark:text-gray-300">
            همه پترن‌های مهم در یک صفحه زنده و زیبا
          </p>
          <h1 className="text-6xl font-bold mb-8">
            تم فعلی: {theme === "dark" ? "تیره" : "روشن"}
          </h1>
          <button
            onClick={toggleTheme}
            className="mt-6 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-xl font-bold transition"
          >
            تم {theme === "dark" ? "روشن" : "تیره"}
          </button>
        </header>

        <Tabs defaultTab="home">
          <TabList>
            <Tab id="home">خانه</Tab>
            <Tab id="users">کاربران</Tab>
            <Tab id="counter">شمارنده</Tab>
            <Tab id="mouse">ماوس</Tab>
            <Tab id="protected">صفحه محافظت‌شده</Tab>
          </TabList>

          <div className="mt-8 space-y-12">
            <TabPanel id="home">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl text-white">
                  <h3 className="text-2xl font-bold">Custom Hooks</h3>
                  <p className="mt-2">منطق قابل استفاده مجدد</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl text-white">
                  <h3 className="text-2xl font-bold">Compound Components</h3>
                  <p className="mt-2">مثل Tabs و Select حرفه‌ای</p>
                </div>
                <div className="p-6 bg-gradient-to-br from-green-500 to-teal-600 rounded-2xl text-white">
                  <h3 className="text-2xl font-bold">Context + Provider</h3>
                  <p className="mt-2">مدیریت حالت گلوبال</p>
                </div>
              </div>
            </TabPanel>

            <TabPanel id="users">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold mb-6 text-cyan-600">
                  Container / Presentational
                </h2>
                <UserListContainer />
              </div>
            </TabPanel>

            <TabPanel id="counter">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl text-center">
                <h2 className="text-3xl font-bold mb-8 text-purple-600">
                  State Reducer Pattern
                </h2>
                <CounterWithReducer />
              </div>
            </TabPanel>

            <TabPanel id="mouse">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold mb-6 text-pink-600">
                  Render Props Pattern
                </h2>
                <MouseTracker>
                  {({ x, y }) => (
                    <div className="text-center py-20 bg-gradient-to-br from-pink-100 to-purple-100 dark:from-pink-800 dark:to-gray-900 rounded-xl">
                      <p className="text-6xl font-bold text-purple-700">
                        ({x}, {y})
                      </p>
                      <p className="mt-4 text-xl">موقعیت ماوس رو دنبال کن!</p>
                    </div>
                  )}
                </MouseTracker>
              </div>
            </TabPanel>

            <TabPanel id="protected">
              <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
                <h2 className="text-3xl font-bold mb-6 text-red-600">
                  Higher-Order Component (HOC)
                </h2>
                <LoginButton />
                <div className="mt-8">
                  <ProtectedDashboard />
                </div>
              </div>
            </TabPanel>
          </div>
        </Tabs>
      </div>
    </div>
  );
}
