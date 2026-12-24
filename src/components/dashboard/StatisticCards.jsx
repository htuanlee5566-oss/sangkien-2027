import { Award, Flag, Shield, Users, UserRound, Star } from "lucide-react";

const iconMap = {
  "SĨ QUAN": Star,
  "QNCN": Award,
  "HSQ, CS": Shield,
  "ĐẢNG VIÊN": Flag,
  "ĐOÀN VIÊN": UserRound,
  "TỔNG QUÂN SỐ": Users
};

export default function StatisticCards({ items }) {
  
  return (
    <div className="stats-grid">
      {items?.map((item) => {
        const Icon = iconMap[item.label] || Users;
        return (
          <article className="stat-card" key={item.label}>
            <div className={`stat-icon ${item.tone}`}><Icon size={22} /></div>
            <div>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          </article>
        );
      })}
    </div>
  );
}
