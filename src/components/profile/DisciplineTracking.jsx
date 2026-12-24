
import {
  UserRound,
  CalendarDays,
  ClipboardCheck,
  MessageSquareText,
  UserCheck,
  FileText,
} from "lucide-react";

import "./DisciplineTracking.css";

export default function DisciplineTracking({
  soldier,
  partyComments = [],
}) {
  const formatDate = (date) => {
    if (!date) return "Chưa cập nhật";

    return new Date(`${date}T00:00:00`).toLocaleDateString("vi-VN");
  };

  const sortedComments = [...partyComments].sort(
    (a, b) =>
      new Date(b.ngayNhanXet || 0) -
      new Date(a.ngayNhanXet || 0)
  );

  return (
    <section className="tab-content discipline-page">

      <div className="discipline-heading">
        <div>
          <h3>NHẬN XÉT ĐẢNG VIÊN KÈM CẶP</h3>
          <p>
            Theo dõi quá trình nhận xét, giúp đỡ và rèn luyện
            quân nhân của đảng viên được phân công kèm cặp.
          </p>
        </div>

        <div className="discipline-heading-icon">
          <ClipboardCheck size={25} />
        </div>
      </div>

      {/* Thông tin quân nhân */}
      <div className="detail-card discipline-soldier">
        <div className="discipline-card-title">
          <UserRound size={18} />
          <h4>THÔNG TIN QUÂN NHÂN</h4>
        </div>

        <div className="discipline-soldier-info">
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

      {/* Lịch sử nhận xét */}
      <div className="detail-card discipline-history">
        <div className="discipline-card-title">
          <MessageSquareText size={18} />
          <h4>LỊCH SỬ NHẬN XÉT, KÈM CẶP</h4>

          <span className="discipline-count">
            {sortedComments.length} lần
          </span>
        </div>

        {sortedComments.length === 0 ? (
          <div className="discipline-empty">
            <FileText size={34} />
            <strong>Chưa có dữ liệu nhận xét</strong>
            <span>
              Chưa ghi nhận nội dung nhận xét đảng viên kèm cặp
              đối với quân nhân này.
            </span>
          </div>
        ) : (
          <div className="discipline-list">
            {sortedComments.map((item, index) => (
              <article
                className="discipline-item"
                key={item.id}
              >
                <div className="discipline-item-number">
                  {sortedComments.length - index}
                </div>

                <div className="discipline-item-content">
                  <div className="discipline-item-top">
                    <div>
                      <span className="discipline-date">
                        <CalendarDays size={14} />
                        {formatDate(item.ngayNhanXet)}
                      </span>

                      <h5>
                        Nhận xét lần {sortedComments.length - index}
                      </h5>
                    </div>

                    <span className="discipline-result">
                      {item.ketQua || "Chưa đánh giá"}
                    </span>
                  </div>

                  <div className="discipline-reviewer">
                    <UserCheck size={16} />
                    <div>
                      <strong>
                        {item.nguoiNhanXet || "Chưa cập nhật"}
                      </strong>
                      <span>
                        {item.chucVuNguoiNhanXet || "Chưa cập nhật"}
                      </span>
                    </div>
                  </div>

                  <div className="discipline-comment">
                    <strong>Nội dung nhận xét</strong>
                    <p>
                      {item.noiDungNhanXet || "Chưa có nội dung nhận xét."}
                    </p>
                  </div>

                  {item.ghiChu && (
                    <div className="discipline-note">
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
