
import {
  ShieldCheck,
  ShieldAlert,
  ClipboardList,
  CalendarDays,
  FileText,
  AlertCircle,
  UserRound,
} from "lucide-react";

import "./DisciplineCompliance.css";

export default function DisciplineCompliance({
  soldier,
  records = [],
}) {
  // Chỉ lấy các bản ghi kỷ luật của quân nhân
  const disciplineRecords = records
    .filter((item) => item.loai === "Kỷ luật")
    .sort(
      (a, b) =>
        new Date(b.ngayQuyetDinh || 0) -
        new Date(a.ngayQuyetDinh || 0)
    );

  const totalRecords = disciplineRecords.length;

  const disciplineLevel =
    soldier?.yThucToChucKyLuat || "Chưa cập nhật";

  const formatDate = (date) => {
    if (!date) return "Chưa cập nhật";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("vi-VN");
  };

  const getLevelClass = (level) => {
    if (level === "Tốt") return "compliance-good";
    if (level === "Khá") return "compliance-medium";
    if (level === "Trung bình") return "compliance-warning";
    if (level === "Yếu") return "compliance-danger";

    return "compliance-neutral";
  };

  return (
    <section className="tab-content discipline-compliance">

      {/* Tiêu đề */}
      <div className="compliance-heading">
        <div>
          <h3>THEO DÕI VIỆC CHẤP HÀNH KỶ LUẬT</h3>
          <p>
            Quản lý, theo dõi tình hình chấp hành kỷ luật,
            pháp luật và việc thực hiện nền nếp chính quy
            của quân nhân.
          </p>
        </div>

        <div className="compliance-heading-icon">
          <ShieldCheck size={26} />
        </div>
      </div>

      {/* Thông tin quân nhân */}
      <div className="detail-card compliance-soldier">
        <div className="compliance-section-title">
          <UserRound size={18} />
          <h4>THÔNG TIN QUÂN NHÂN</h4>
        </div>

        <div className="compliance-soldier-grid">
          <div>
            <span>Họ và tên</span>
            <strong>{soldier?.hoTen || "Chưa cập nhật"}</strong>
          </div>

          <div>
            <span>Số hiệu quân nhân</span>
            <strong>{soldier?.soHieu || "Chưa cập nhật"}</strong>
          </div>

          <div>
            <span>Cấp bậc</span>
            <strong>{soldier?.tenCapBac || "Chưa cập nhật"}</strong>
          </div>

          <div>
            <span>Chức vụ</span>
            <strong>{soldier?.tenChucVu || "Chưa cập nhật"}</strong>
          </div>

          <div>
            <span>Đơn vị</span>
            <strong>{soldier?.tenDonVi || "Chưa cập nhật"}</strong>
          </div>
        </div>
      </div>

      {/* Thống kê */}
      <div className="compliance-stats">
        <div className="detail-card compliance-stat-card">
          <div className="compliance-stat-icon green">
            <ShieldCheck size={21} />
          </div>
          <div>
            <span>Ý thức tổ chức kỷ luật</span>
            <strong className={getLevelClass(disciplineLevel)}>
              {disciplineLevel}
            </strong>
          </div>
        </div>

        <div className="detail-card compliance-stat-card">
          <div className="compliance-stat-icon blue">
            <ClipboardList size={21} />
          </div>
          <div>
            <span>Số lần bị xử lý kỷ luật</span>
            <strong>{totalRecords}</strong>
          </div>
        </div>

        <div className="detail-card compliance-stat-card">
          <div className="compliance-stat-icon orange">
            <CalendarDays size={21} />
          </div>
          <div>
            <span>Lần xử lý gần nhất</span>
            <strong>
              {totalRecords
                ? formatDate(disciplineRecords[0].ngayQuyetDinh)
                : "Chưa có"}
            </strong>
          </div>
        </div>
      </div>

      {/* Nhận xét chung */}
      <div className="detail-card compliance-assessment">
        <div className="compliance-section-title">
          <ShieldCheck size={18} />
          <h4>ĐÁNH GIÁ TÌNH HÌNH CHẤP HÀNH</h4>
        </div>

        <div className="compliance-assessment-content">
          <div className="compliance-assessment-icon">
            <ShieldCheck size={24} />
          </div>

          <div>
            <strong>
              Ý thức tổ chức kỷ luật: {disciplineLevel}
            </strong>
            <p>
              {soldier?.yThucToChucKyLuat
                ? `Theo thông tin hồ sơ hiện tại, quân nhân được đánh giá ý thức tổ chức kỷ luật ở mức ${disciplineLevel.toLowerCase()}.`
                : "Chưa có thông tin đánh giá ý thức tổ chức kỷ luật của quân nhân."}
            </p>

            {soldier?.nhanXetChung && (
              <p>
                <strong>Nhận xét chung:</strong>{" "}
                {soldier.nhanXetChung}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Lịch sử kỷ luật */}
      <div className="detail-card compliance-history">
        <div className="compliance-section-title">
          <FileText size={18} />
          <h4>LỊCH SỬ XỬ LÝ KỶ LUẬT</h4>

          <span className="compliance-count">
            {totalRecords} bản ghi
          </span>
        </div>

        {totalRecords === 0 ? (
          <div className="compliance-empty">
            <ShieldCheck size={38} />
            <strong>Chưa có dữ liệu kỷ luật</strong>
            <span>
              Chưa ghi nhận bản ghi xử lý kỷ luật đối với quân nhân này.
            </span>
          </div>
        ) : (
          <div className="compliance-record-list">
            {disciplineRecords.map((item, index) => (
              <article
                className="compliance-record"
                key={item.id}
              >
                <div className="compliance-record-number">
                  {index + 1}
                </div>

                <div className="compliance-record-content">
                  <div className="compliance-record-header">
                    <div>
                      <span className="compliance-record-date">
                        <CalendarDays size={14} />
                        {formatDate(item.ngayQuyetDinh)}
                      </span>

                      <h5>
                        {item.lyDo || "Nội dung kỷ luật chưa cập nhật"}
                      </h5>
                    </div>

                    <span className="compliance-record-badge">
                      <AlertCircle size={13} />
                      Kỷ luật
                    </span>
                  </div>

                  <div className="compliance-record-details">
                    <div>
                      <span>Hình thức xử lý</span>
                      <strong>
                        {item.hinhThuc || "Chưa cập nhật"}
                      </strong>
                    </div>

                    <div>
                      <span>Số quyết định</span>
                      <strong>
                        {item.soQuyetDinh || "Chưa cập nhật"}
                      </strong>
                    </div>

                    <div>
                      <span>Cấp quyết định</span>
                      <strong>
                        {item.capQuyetDinh || "Chưa cập nhật"}
                      </strong>
                    </div>
                  </div>

                  {item.ghiChu && (
                    <div className="compliance-record-note">
                      <strong>Ghi chú:</strong> {item.ghiChu}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
