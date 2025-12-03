// hooks/useFetch.ts
import { useState, useEffect } from "react";
import { User } from "../Container Presentational Pattern/UserList";

type FetchState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};

export const useFetch = <T>(url: string): FetchState<T> => {
  const [state, setState] = useState<FetchState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) throw new Error("خطا در دریافت اطلاعات");
        const json = await res.json();
        setState({ data: json, loading: false, error: null });
      } catch (err) {
        setState({ data: null, loading: false, error: (err as Error).message });
      }
    };
    fetchData();
  }, [url]);

  return state;
};

// استفاده:
const { data, loading, error } = useFetch<User[]>(
  "https://api.example.com/users"
);
