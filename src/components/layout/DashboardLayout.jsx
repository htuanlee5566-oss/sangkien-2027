import Header from "./Header";
import Sidebar from "./Sidebar";

export default function DashboardLayout({ children, sidebarProps }) {
  return (
    <div className="app-shell">
      <Header />
      <div className="workspace">
        <Sidebar {...sidebarProps} />
        {children}
      </div>
    </div>
  );
}
