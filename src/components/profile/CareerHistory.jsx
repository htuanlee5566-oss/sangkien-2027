
import {
    BriefcaseBusiness,
    Building2,
    CalendarDays,
    ChevronRight,
    History,
    MapPin,
    Milestone,
    Award,
    Shield
} from "lucide-react";

import "./CareerHistory.css";

export default function CareerHistory({
    items = [],
    donvi = [],
    capbac = [],
    chucvu = []
}) {
    // Chuyển ID thành tên tương ứng
    const getUnitName = (id) =>
        donvi.find(item => item.id === id)?.tenDonVi || "Chưa cập nhật";

    const getRankName = (id) =>
        capbac.find(item => item.id === id)?.tenCapBac || "Chưa cập nhật";

    const getPositionName = (id) =>
        chucvu.find(item => item.id === id)?.tenChucVu || "Chưa cập nhật";

    // Sắp xếp theo ngày bắt đầu giảm dần
    const sortedItems = [...items].sort(
        (a, b) => new Date(b.tuNgay || 0) - new Date(a.tuNgay || 0)
    );

    const formatDate = (date) => {
        if (!date) return "Chưa cập nhật";

        const parsed = new Date(date);

        if (Number.isNaN(parsed.getTime())) return date;

        return parsed.toLocaleDateString("vi-VN");
    };

    // Xác định giai đoạn đầu tiên
    const firstDate = items.length
        ? [...items].sort(
            (a, b) => new Date(a.tuNgay || 0) - new Date(b.tuNgay || 0)
        )[0].tuNgay
        : null;

    const latestDate = sortedItems[0]?.tuNgay;

    return (
        <section className="career-history">

            {/* HEADER */}
            <div className="career-header">
                <div className="career-heading">
                    <div className="career-main-icon">
                        <BriefcaseBusiness size={23} />
                    </div>

                    <div>
                        <span className="career-eyebrow">
                            HỒ SƠ QUÂN NHÂN
                        </span>

                        <h3>QUÁ TRÌNH CÔNG TÁC</h3>

                        <p>
                            Lịch sử công tác và quá trình phát triển của quân nhân
                        </p>
                    </div>
                </div>

                <div className="career-total">
                    <History size={15} />
                    <strong>{items.length}</strong>
                    <span>Giai đoạn</span>
                </div>
            </div>

            {/* SUMMARY */}
            <div className="career-summary">
                <div className="career-summary-item">
                    <div className="career-summary-icon blue">
                        <CalendarDays size={19} />
                    </div>

                    <div>
                        <span>Giai đoạn đầu tiên</span>
                        <strong>
                            {firstDate
                                ? formatDate(firstDate)
                                : "Chưa cập nhật"}
                        </strong>
                    </div>
                </div>

                <div className="career-summary-item">
                    <div className="career-summary-icon green">
                        <Award size={19} />
                    </div>

                    <div>
                        <span>Giai đoạn gần nhất</span>
                        <strong>
                            {latestDate
                                ? formatDate(latestDate)
                                : "Chưa cập nhật"}
                        </strong>
                    </div>
                </div>
            </div>

            {/* TIMELINE */}
            <div className="career-section-title">
                <Milestone size={18} />
                <span>DIỄN BIẾN QUÁ TRÌNH CÔNG TÁC</span>
            </div>

            {sortedItems.length > 0 ? (
                <div className="career-timeline">
                    {sortedItems.map((item, index) => (
                        <div
                            className="career-timeline-item"
                            key={item.id || `${item.tuNgay}-${index}`}
                        >
                            <div className="career-timeline-marker">
                                <div className={`career-marker-dot ${index === 0 ? "current" : ""}`}>
                                    {index === 0 ? (
                                        <Award size={15} />
                                    ) : (
                                        <BriefcaseBusiness size={14} />
                                    )}
                                </div>

                                {index !== sortedItems.length - 1 && (
                                    <div className="career-timeline-line" />
                                )}
                            </div>

                            <div className={`career-timeline-content ${index === 0 ? "latest" : ""}`}>

                                <div className="career-timeline-top">
                                    <div className="career-year">
                                        <CalendarDays size={14} />
                                        {formatDate(item.tuNgay)}
                                        {" - "}
                                        {item.denNgay
                                            ? formatDate(item.denNgay)
                                            : "Đến nay"}
                                    </div>

                                    {index === 0 && (
                                        <span className="career-current-badge">
                                            GẦN NHẤT
                                        </span>
                                    )}
                                </div>

                                <div className="career-detail">

                                    <div className="career-detail-item">
                                        <div className="career-detail-icon">
                                            <Building2 size={17} />
                                        </div>

                                        <div>
                                            <span>Đơn vị công tác</span>
                                            <strong>
                                                {getUnitName(item.donViId)}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="career-detail-item">
                                        <div className="career-detail-icon position">
                                            <Award size={17} />
                                        </div>

                                        <div>
                                            <span>Chức vụ đảm nhiệm</span>
                                            <strong>
                                                {getPositionName(item.chucVuId)}
                                            </strong>
                                        </div>
                                    </div>

                                    <div className="career-detail-item">
                                        <div className="career-detail-icon">
                                            <Shield size={17} />
                                        </div>

                                        <div>
                                            <span>Cấp bậc</span>
                                            <strong>
                                                {getRankName(item.capBacId)}
                                            </strong>
                                        </div>
                                    </div>

                                </div>

                                {item.noiDung && (
                                    <div className="career-description">
                                        <strong>Nội dung công tác:</strong>
                                        <p>{item.noiDung}</p>
                                    </div>
                                )}

                                {item.ghiChu && (
                                    <div className="career-description">
                                        <strong>Ghi chú:</strong>
                                        <p>{item.ghiChu}</p>
                                    </div>
                                )}

                                <div className="career-card-footer">
                                    <span>
                                        <MapPin size={13} />
                                        Lịch sử công tác quân nhân
                                    </span>

                                    <ChevronRight size={16} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="career-empty">
                    <div className="career-empty-icon">
                        <History size={30} />
                    </div>

                    <strong>Chưa có dữ liệu quá trình công tác</strong>

                    <span>
                        Thông tin công tác sẽ được hiển thị tại đây khi được cập nhật.
                    </span>
                </div>
            )}

            {/* FOOTER */}
            {items.length > 0 && (
                <div className="career-footer">
                    <History size={15} />

                    <span>
                        Tổng hợp {items.length} giai đoạn công tác trong hồ sơ quân nhân.
                    </span>
                </div>
            )}
        </section>
    );
}
