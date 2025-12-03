// src/hoc/withAuth.tsx
import type { ComponentType } from "react";

/**
 * HOC که کامپوننت رو فقط در صورت لاگین بودن نشون می‌ده
 */
export const withAuth = <P extends object>(
  WrappedComponent: ComponentType<P>
) => {
  const AuthenticatedComponent: React.FC<P> = (props) => {
    // اینجا می‌تونی از هر چیزی برای چک کردن لاگین استفاده کنی
    // من ساده از localStorage استفاده کردم
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

    if (!isLoggedIn) {
      return (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">Locked</div>
          <p className="text-2xl text-red-600 font-bold mb-6">
            اجازه دسترسی ندارید!
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            لطفاً اول روی دکمه «ورود به حساب» کلیک کنید
          </p>
        </div>
      );
    }

    // اگر لاگین بود، کامپوننت اصلی رو نشون بده
    return <WrappedComponent {...(props as P)} />;
  };

  // برای دیباگ بهتره اسم بذاریم
  AuthenticatedComponent.displayName = `withAuth(${
    WrappedComponent.displayName || WrappedComponent.name || "Component"
  })`;

  return AuthenticatedComponent;
};
