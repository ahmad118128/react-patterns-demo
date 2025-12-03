import { useState, useEffect } from "react";
import { UserList } from "./UserList";
import type { User } from "./UserList";

export const UserListContainer = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setUsers([
        { name: "ahmad", email: "dev.ahmadsafari@gmail.com", id: "1" },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleUserClick = (name: string) => {
    alert(`سلام ${name}!`);
  };

  return (
    <UserList users={users} onUserClick={handleUserClick} loading={loading} />
  );
};
