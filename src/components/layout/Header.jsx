import { Bell, CalendarDays, ChevronDown, Search } from "lucide-react";

export default function Header() {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark">★</div>
        <div className="brand-copy">
          <h1>PHẦN MỀM QUẢN LÝ VÀ CHẤM ĐIỂM QUÂN NHÂN</h1>
          <p>ĐƠN VỊ: ĐẠI ĐỘI 7&nbsp; • &nbsp;TIỂU ĐOÀN 3&nbsp; • &nbsp;LỮ ĐOÀN 283</p>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="global-search">
          <Search size={15} />
          <input placeholder="Tìm nhanh..." aria-label="Tìm nhanh" />
        </label>
        <button className="icon-button" aria-label="Thông báo"><Bell size={18} /><i /></button>
        <button className="icon-button" aria-label="Lịch"><CalendarDays size={18} /></button>
        <button className="admin-profile">
          <img src="https://i.pravatar.cc/80?img=68" alt="Ảnh quản trị viên" />
          <span><small>Admin: Đại úy</small><strong>Nguyễn Thế Hùng</strong></span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}
