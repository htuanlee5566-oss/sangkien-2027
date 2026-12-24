import { Search, UserRound } from "lucide-react";

export default function SoldierList({
  soldiers,
  selectedId,
  keyword,
  onKeywordChange,
  onSelect
}) {
  return (
    <section className="soldier-panel">
      <div className="section-heading">
        <span>DANH SÁCH QUÂN NHÂN</span>
        <span className="count-pill">{soldiers.length}</span>
      </div>

      <label className="soldier-search">
        <Search size={16} />
        <input
          value={keyword}
          onChange={(event) => onKeywordChange(event.target.value)}
          placeholder="Tìm kiếm quân nhân (tên, số hiệu)..."
        />
      </label>

      <div className="soldier-list">
        {soldiers.map((soldier) => (
          <button
            className={`soldier-item ${selectedId === soldier.id ? "active" : ""}`}
            key={soldier.id}
            onClick={() => onSelect(soldier.id)}
          >
            <img src={soldier.avatar} alt="" />
            <span className="soldier-main">
              <small>{soldier.rank}</small>
              <strong>{soldier.fullName} - {soldier.category === "Sĩ quan" ? "SQ" : "CS"}</strong>
            </span>
            <small className="soldier-unit">{soldier.unit}</small>
          </button>
        ))}
        {soldiers.length === 0 && (
          <div className="empty-state"><UserRound size={22} /> Không tìm thấy quân nhân phù hợp.</div>
        )}
      </div>
    </section>
  );
}
