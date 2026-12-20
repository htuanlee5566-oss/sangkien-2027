import { useAuth } from "../../hooks/useAuth";


export default function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>HỆ THỐNG QUẢN LÝ QUÂN NHÂN</h1>

      <p>Xin chào: {user?.fullName || user?.username}</p>

      <button onClick={logout}>
        Đăng xuất
      </button>
    </div>
  );
}
