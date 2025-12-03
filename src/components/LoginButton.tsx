export const LoginButton = () => {
  const login = () => {
    localStorage.setItem("isLoggedIn", "true");
    window.location.reload();
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    window.location.reload();
  };

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

  return (
    <div className="text-center">
      {isLoggedIn ? (
        <button
          onClick={logout}
          className="px-10 py-5 bg-red-600 hover:bg-red-700 rounded-2xl text-xl font-bold transition shadow-lg"
        >
          خروج از حساب
        </button>
      ) : (
        <button
          onClick={login}
          className="px-10 py-5 bg-green-600 hover:bg-green-700 rounded-2xl text-xl font-bold transition shadow-lg"
        >
          ورود به حساب (تست)
        </button>
      )}
      <p className="mt-4 text-sm text-gray-500">
        {isLoggedIn ? "وضعیت: لاگین شده" : "وضعیت: مهمان"}
      </p>
    </div>
  );
};
