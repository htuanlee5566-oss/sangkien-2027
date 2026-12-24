
import {
    Brain,
    HeartHandshake,
    ClipboardList,
    CalendarDays,
    MessageSquareText,
    UserRound,
    ShieldCheck,
    AlertTriangle,
    FileText,
} from "lucide-react";

import "./IdeologyTracking.css";

export default function IdeologyTracking({
    soldier,
    records = [],
}) {
    // Sắp xếp diễn biến tư tưởng mới nhất lên đầu
    const sortedRecords = [...records].sort(
        (a, b) =>
            new Date(b.ngayGhiNhan || 0) -
            new Date(a.ngayGhiNhan || 0)
    );

    const totalRecords = sortedRecords.length;

    const normalCount = records.filter(
        (item) => item.mucDo === "Bình thường"
    ).length;

    const attentionCount = records.filter(
        (item) => item.mucDo === "Cần quan tâm"
    ).length;

    const complexCount = records.filter(
        (item) => item.mucDo === "Phức tạp"
    ).length;

    const latestRecord = sortedRecords[0];

    const formatDate = (date) => {
        if (!date) return "Chưa cập nhật";

        const parsedDate = new Date(`${date}T00:00:00`);

        if (Number.isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString("vi-VN");
    };

    const getLevelClass = (level) => {
        switch (level) {
            case "Bình thường":
                return "ideology-normal";

            case "Cần quan tâm":
                return "ideology-attention";

            case "Phức tạp":
                return "ideology-complex";

            default:
                return "ideology-neutral";
        }
    };

    const getLevelIcon = (level) => {
        if (level === "Phức tạp") {
            return <AlertTriangle size={15} />;
        }

        if (level === "Cần quan tâm") {
            return <AlertTriangle size={15} />;
        }

        return <ShieldCheck size={15} />;
    };

    return (
        <section className="tab-content ideology-page">

            {/* Tiêu đề */}
            <div className="ideology-heading">
                <div>
                    <h3>QUẢN LÝ, THEO DÕI TÌNH HÌNH TƯ TƯỞNG</h3>
                    <p>
                        Nắm chắc tình hình tư tưởng, tâm tư, nguyện vọng;
                        kịp thời phát hiện và giải quyết những vấn đề
                        nảy sinh trong quá trình công tác, học tập và rèn luyện.
                    </p>
                </div>

                <div className="ideology-heading-icon">
                    <Brain size={26} />
                </div>
            </div>

            {/* Thông tin quân nhân */}
            <div className="detail-card ideology-soldier">
                <div className="ideology-section-title">
                    <UserRound size={18} />
                    <h4>THÔNG TIN QUÂN NHÂN</h4>
                </div>

                <div className="ideology-soldier-grid">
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

            {/* Thống kê tư tưởng */}
            <div className="ideology-stats">
                <div className="detail-card ideology-stat-card">
                    <div className="ideology-stat-icon blue">
                        <ClipboardList size={21} />
                    </div>

                    <div>
                        <span>Tổng số lần nắm bắt</span>
                        <strong>{totalRecords}</strong>
                    </div>
                </div>

                <div className="detail-card ideology-stat-card">
                    <div className="ideology-stat-icon green">
                        <ShieldCheck size={21} />
                    </div>

                    <div>
                        <span>Bình thường</span>
                        <strong className="ideology-normal">{normalCount}</strong>
                    </div>
                </div>

                <div className="detail-card ideology-stat-card">
                    <div className="ideology-stat-icon orange">
                        <AlertTriangle size={21} />
                    </div>

                    <div>
                        <span>Cần quan tâm</span>
                        <strong className="ideology-attention">{attentionCount}</strong>
                    </div>
                </div>

                <div className="detail-card ideology-stat-card">
                    <div className="ideology-stat-icon red">
                        <AlertTriangle size={21} />
                    </div>

                    <div>
                        <span>Phức tạp</span>
                        <strong className="ideology-complex">{complexCount}</strong>
                    </div>
                </div>
            </div>

            {/* Tình hình tư tưởng gần nhất */}
            <div className="detail-card ideology-overview">
                <div className="ideology-section-title">
                    <Brain size={18} />
                    <h4>TÌNH HÌNH TƯ TƯỞNG GẦN NHẤT</h4>
                </div>

                {latestRecord ? (
                    <div className="ideology-latest-content">
                        <div className="ideology-latest-top">
                            <div>
                                <span className="ideology-latest-date">
                                    <CalendarDays size={14} />
                                    {formatDate(latestRecord.ngayGhiNhan)}
                                </span>

                                <strong>
                                    {latestRecord.tinhHinhTuTuong || "Chưa cập nhật"}
                                </strong>
                            </div>

                            <span
                                className={`ideology-level ${getLevelClass(
                                    latestRecord.mucDo
                                )}`}
                            >
                                {getLevelIcon(latestRecord.mucDo)}
                                {latestRecord.mucDo || "Chưa phân loại"}
                            </span>
                        </div>

                        <p>
                            {latestRecord.noiDung ||
                                "Chưa có nội dung nắm bắt tư tưởng."}
                        </p>

                        <div className="ideology-latest-footer">
                            <UserRound size={14} />
                            Người nắm bắt:{" "}
                            <strong>
                                {latestRecord.nguoiNamBat || "Chưa cập nhật"}
                            </strong>
                        </div>
                    </div>
                ) : (
                    <div className="ideology-empty">
                        <Brain size={38} />
                        <strong>Chưa có dữ liệu nắm bắt tư tưởng</strong>
                        <span>
                            Chưa ghi nhận thông tin tình hình tư tưởng của quân nhân.
                        </span>
                    </div>
                )}
            </div>

            {/* Lịch sử diễn biến tư tưởng */}
            <div className="detail-card ideology-history">
                <div className="ideology-section-title">
                    <MessageSquareText size={18} />
                    <h4>LỊCH SỬ NẮM BẮT TƯ TƯỞNG</h4>

                    <span className="ideology-count">
                        {totalRecords} bản ghi
                    </span>
                </div>

                {totalRecords === 0 ? (
                    <div className="ideology-empty">
                        <FileText size={38} />
                        <strong>Chưa có lịch sử nắm bắt tư tưởng</strong>
                        <span>
                            Dữ liệu sẽ được hiển thị sau khi cán bộ cập nhật
                            thông tin vào hệ thống.
                        </span>
                    </div>
                ) : (
                    <div className="ideology-record-list">
                        {sortedRecords.map((item, index) => (
                            <article className="ideology-record" key={item.id}>
                                <div className="ideology-record-number">
                                    {totalRecords - index}
                                </div>

                                <div className="ideology-record-content">
                                    <div className="ideology-record-header">
                                        <div>
                                            <span className="ideology-record-date">
                                                <CalendarDays size={14} />
                                                {formatDate(item.ngayGhiNhan)}
                                            </span>

                                            <h5>
                                                {item.tinhHinhTuTuong || "Nội dung nắm bắt tư tưởng"}
                                            </h5>
                                        </div>

                                        <span
                                            className={`ideology-level ${getLevelClass(
                                                item.mucDo
                                            )}`}
                                        >
                                            {getLevelIcon(item.mucDo)}
                                            {item.mucDo || "Chưa phân loại"}
                                        </span>
                                    </div>

                                    <div className="ideology-record-block">
                                        <strong>Nội dung nắm bắt</strong>
                                        <p>{item.noiDung || "Chưa cập nhật."}</p>
                                    </div>

                                    <div className="ideology-record-block">
                                        <strong>Tâm tư, nguyện vọng</strong>
                                        <p>
                                            {item.tamTuNguyenVong || "Chưa cập nhật."}
                                        </p>
                                    </div>

                                    <div className="ideology-record-block">
                                        <strong>Vấn đề phát sinh</strong>
                                        <p>
                                            {item.vanDePhatSinh || "Không có thông tin."}
                                        </p>
                                    </div>

                                    <div className="ideology-record-block">
                                        <strong>Biện pháp giải quyết</strong>
                                        <p>
                                            {item.bienPhapGiaiQuyet || "Chưa cập nhật."}
                                        </p>
                                    </div>

                                    <div className="ideology-record-result">
                                        <div>
                                            <HeartHandshake size={16} />
                                            <span>Kết quả giải quyết</span>
                                        </div>

                                        <p>{item.ketQua || "Chưa cập nhật."}</p>
                                    </div>

                                    <div className="ideology-record-footer">
                                        <UserRound size={14} />
                                        Người nắm bắt:{" "}
                                        <strong>
                                            {item.nguoiNamBat || "Chưa cập nhật"}
                                        </strong>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}
