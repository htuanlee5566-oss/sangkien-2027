
import {
    Award,
    ShieldAlert,
    CalendarDays,
    FileText,
    UserRound,
    Trophy,
    CheckCircle2,
    Clock,
    ClipboardList,
    Star,
    History
} from "lucide-react";

import "./PartyEvaluation.css";

export default function PartyEvaluation({ soldier = {}, records = [] }) {
    const rewards = records.filter(
        item => item.loai === "Khen thưởng"
    );

    const disciplines = records.filter(
        item => item.loai === "Kỷ luật"
    );

    const totalRewards = rewards.length;
    const totalDisciplines = disciplines.length;

    return (
        <section className="party-evaluation">

            {/* HEADER */}
            <div className="evaluation-header">
                <div className="evaluation-heading">
                    <div className="evaluation-main-icon">
                        <Award size={24} />
                    </div>

                    <div>
                        <span>HỒ SƠ QUÂN NHÂN</span>
                        <h3>KHEN THƯỞNG - KỶ LUẬT</h3>
                        <p>Quản lý thành tích và quá trình chấp hành kỷ luật</p>
                    </div>
                </div>

                <div className="evaluation-person">
                    <UserRound size={15} />
                    {soldier.fullName || "Chưa cập nhật"}
                </div>
            </div>

            {/* STATISTICS */}
            <div className="evaluation-stats">

                <div className="evaluation-stat reward-stat">
                    <div className="evaluation-stat-icon">
                        <Trophy size={23} />
                    </div>

                    <div>
                        <span>Tổng khen thưởng</span>
                        <strong>{totalRewards}</strong>
                        <small>Thành tích được ghi nhận</small>
                    </div>
                </div>

                <div className="evaluation-stat discipline-stat">
                    <div className="evaluation-stat-icon">
                        <ShieldAlert size={23} />
                    </div>

                    <div>
                        <span>Tổng kỷ luật</span>
                        <strong>{totalDisciplines}</strong>
                        <small>Các lần bị xử lý kỷ luật</small>
                    </div>
                </div>
            </div>

            {/* REWARDS */}
            <div className="evaluation-section">

                <div className="evaluation-section-heading">
                    <div className="evaluation-section-title">
                        <div className="evaluation-section-icon reward-color">
                            <Award size={19} />
                        </div>

                        <div>
                            <h4>QUÁ TRÌNH KHEN THƯỞNG</h4>
                            <p>Ghi nhận thành tích và đóng góp của quân nhân</p>
                        </div>
                    </div>

                    <span className="evaluation-count reward-count">
                        {totalRewards} lần
                    </span>
                </div>

                {rewards.length > 0 ? (
                    <div className="evaluation-record-list">
                        {rewards.map((item, index) => (
                            <div className="evaluation-record reward-record" key={item.id || index}>
                                <div className="record-index reward-index">
                                    <Award size={18} />
                                </div>

                                <div className="record-content">
                                    <div className="record-top">
                                        <strong>
                                            {item.title || "Khen thưởng"}
                                        </strong>

                                        <span className="record-date">
                                            <CalendarDays size={13} />
                                            {item.date || "Chưa cập nhật"}
                                        </span>
                                    </div>

                                    <div className="record-description">
                                        <div>
                                            <span>Hình thức</span>
                                            <strong>{item.type || "Chưa cập nhật"}</strong>
                                        </div>

                                        <div>
                                            <span>Cấp quyết định</span>
                                            <strong>{item.authority || "Chưa cập nhật"}</strong>
                                        </div>
                                    </div>

                                    {item.decisionNumber && (
                                        <div className="record-decision">
                                            <FileText size={13} />
                                            Số quyết định: {item.decisionNumber}
                                        </div>
                                    )}

                                    {item.note && (
                                        <p className="record-note">{item.note}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="evaluation-empty reward-empty">
                        <Award size={28} />
                        <strong>Chưa có dữ liệu khen thưởng</strong>
                        <span>Thông tin khen thưởng sẽ được cập nhật tại đây.</span>
                    </div>
                )}
            </div>

            {/* DISCIPLINES */}
            <div className="evaluation-section discipline-section">

                <div className="evaluation-section-heading">
                    <div className="evaluation-section-title">
                        <div className="evaluation-section-icon discipline-color">
                            <ShieldAlert size={19} />
                        </div>

                        <div>
                            <h4>QUÁ TRÌNH KỶ LUẬT</h4>
                            <p>Theo dõi việc chấp hành kỷ luật của quân nhân</p>
                        </div>
                    </div>

                    <span className="evaluation-count discipline-count">
                        {totalDisciplines} lần
                    </span>
                </div>

                {disciplines.length > 0 ? (
                    <div className="evaluation-record-list">
                        {disciplines.map((item, index) => (
                            <div className="evaluation-record discipline-record" key={item.id || index}>
                                <div className="record-index discipline-index">
                                    <ShieldAlert size={18} />
                                </div>

                                <div className="record-content">
                                    <div className="record-top">
                                        <strong>
                                            {item.title || "Vi phạm kỷ luật"}
                                        </strong>

                                        <span className="record-date">
                                            <CalendarDays size={13} />
                                            {item.date || "Chưa cập nhật"}
                                        </span>
                                    </div>

                                    <div className="record-description">
                                        <div>
                                            <span>Hình thức kỷ luật</span>
                                            <strong>{item.type || "Chưa cập nhật"}</strong>
                                        </div>

                                        <div>
                                            <span>Cấp quyết định</span>
                                            <strong>{item.authority || "Chưa cập nhật"}</strong>
                                        </div>
                                    </div>

                                    {item.decisionNumber && (
                                        <div className="record-decision">
                                            <FileText size={13} />
                                            Số quyết định: {item.decisionNumber}
                                        </div>
                                    )}

                                    <div className="discipline-status">
                                        {item.status === "completed" ? (
                                            <>
                                                <CheckCircle2 size={14} />
                                                Đã chấp hành xong
                                            </>
                                        ) : (
                                            <>
                                                <Clock size={14} />
                                                {item.status === "ongoing"
                                                    ? "Đang chấp hành"
                                                    : "Chưa cập nhật tình trạng"}
                                            </>
                                        )}
                                    </div>

                                    {item.note && (
                                        <p className="record-note">{item.note}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="evaluation-empty discipline-empty">
                        <CheckCircle2 size={28} />
                        <strong>Chưa có dữ liệu kỷ luật</strong>
                        <span>Chưa có thông tin kỷ luật được cập nhật trong hồ sơ.</span>
                    </div>
                )}
            </div>

            {/* COMMENT */}
            <div className="evaluation-comment">
                <div className="evaluation-comment-heading">
                    <div className="evaluation-section-icon comment-color">
                        <ClipboardList size={19} />
                    </div>

                    <div>
                        <h4>NHẬN XÉT, ĐÁNH GIÁ</h4>
                        <p>Nhận xét chung về thành tích và ý thức chấp hành</p>
                    </div>
                </div>

                <div className="evaluation-comment-content">
                    <p>
                        {soldier.partyComment || "Chưa có nội dung nhận xét, đánh giá được cập nhật."}
                    </p>
                </div>
            </div>

            {/* FOOTER */}
            <div className="evaluation-footer">
                <History size={15} />
                <span>
                    Dữ liệu được tổng hợp từ hồ sơ quản lý quân nhân.
                </span>
            </div>

        </section>
    );
}
