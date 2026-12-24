import { CheckCircle2 } from "lucide-react";

function InfoLine({ label, children }) {
  return <div className="info-line"><span>{label}:</span><div>{children || "Chưa cập nhật"}</div></div>;
}

export default function ProfileHeader({ soldier }) {
  if (!soldier) return <div className="empty-profile">Chọn một quân nhân để xem hồ sơ.</div>;

  return (
    <section className="profile-header card-surface">
      <div className="portrait-wrap">
        <img src={soldier.avatar} alt={`Ảnh chân dung ${soldier.fullName}`} />
        <span>Ảnh chân dung</span>
      </div>
      <div className="profile-info">
        <InfoLine label="Họ và tên"><strong>{soldier.fullName.toLocaleUpperCase("vi")}</strong></InfoLine>
        <InfoLine label="Cấp bậc / Chức vụ">{soldier.rank} - {soldier.position}</InfoLine>
        <InfoLine label="Số hiệu quân nhân">{soldier.militaryId} <em className="separator">|</em> Quê quán: {soldier.hometown}</InfoLine>
        <InfoLine label="Số CCCD">{soldier.citizenId}</InfoLine>
        <InfoLine label="Số điện thoại">{soldier.phone}</InfoLine>
        <InfoLine label="Link MXH"><a href="#social">{soldier.social}</a><em className="separator"> · </em><a href="#zalo">{soldier.zalo}</a></InfoLine>
        <InfoLine label="Chất lượng chính trị">
          <strong className="quality-good">{soldier.politicalQuality}</strong> - {soldier.politicalNote}
        </InfoLine>
        <InfoLine label="Trạng thái"><CheckCircle2 size={14} className="inline-check" /> {soldier.readiness}</InfoLine>
      </div>
    </section>
  );
}
