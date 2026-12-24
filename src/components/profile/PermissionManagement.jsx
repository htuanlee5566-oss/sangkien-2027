export default function PermissionManagement({ soldier }) {
  return (
    <section className="tab-content">
      <h3>PHÂN QUYỀN HỆ THỐNG</h3>

      <div className="detail-card">
        <p><strong>Họ và tên:</strong> {soldier.fullName}</p>
        <p><strong>Chức vụ:</strong> {soldier.position}</p>
        <p><strong>Quyền hạn:</strong> Chưa thiết lập.</p>
      </div>
    </section>
  );
}