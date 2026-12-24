import { ClipboardList, FileBarChart, Home, Settings, ShieldCheck } from "lucide-react";
import StatisticCards from "../dashboard/StatisticCards";
import SoldierList from "../dashboard/SoldierList";

const navigation = [
  { label: "Trang chủ & Báo cáo", icon: Home },
  { label: "Quản lý Hồ sơ Quân nhân", icon: ClipboardList, active: true },
  { label: "Đánh giá chất lượng định kỳ", icon: FileBarChart },
  { label: "Thiết lập hệ thống", icon: Settings }
];

export default function Sidebar(props) {
  return (
    <aside className="sidebar">
      <StatisticCards items={props.statistics} />
      <nav className="side-navigation">
        {navigation.map(({ label, icon: Icon, active }) => (
          <button className={active ? "nav-item active" : "nav-item"} key={label}>
            <Icon size={16} />
            <span>{label}</span>
          </button>
        ))}
      </nav>
      <SoldierList {...props} />
      <div className="sidebar-footer"><ShieldCheck size={15} /> Hệ thống quản lý nội bộ</div>
    </aside>
  );
}
