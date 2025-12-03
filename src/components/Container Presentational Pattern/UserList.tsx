export type User = {
  id: string;
  name: string;
  email: string;
};
type UserListProps = {
  users: User[];
  onUserClick: (name: string) => void;
  loading: boolean;
};

export const UserList: React.FC<UserListProps> = ({
  users,
  onUserClick,
  loading,
}) => {
  if (loading) return <p>در حال بارگذاری...</p>;

  return (
    <ul className="space-y-2">
      {users.map((item) => (
        <li
          key={item.id}
          onClick={() => onUserClick(item.name)}
          className="p-3 bg-white rounded shadow cursor-pointer hover:bg-gray-100"
        >
          {item.name}
        </li>
      ))}
    </ul>
  );
};
