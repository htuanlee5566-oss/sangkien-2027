
import {
    MapPin,
    Calendar,
    Briefcase,
    Shield,
    GraduationCap,
    Users,
    Building2,
    Flag,
    CheckCircle2,
    XCircle,
    Fingerprint,
    Contact,
    Star,
    Award
} from "lucide-react";

import "./style.css";
import SoldierAvatar from "./SoldierAvatar";

export default function SoldierInfo({ soldier = {} }) {
    // Lấy dữ liệu đúng theo các trường trong db.json
    const personalFields = [
        {
            label: "Ngày sinh",
            value: soldier.ngaySinh,
            icon: Calendar,
            color: "blue"
        },
        {
            label: "Quê quán",
            value: soldier.queQuan,
            icon: MapPin,
            color: "green"
        },
        {
            label: "Dân tộc",
            value: soldier.danToc,
            icon: Users,
            color: "purple"
        },
        {
            label: "Trình độ học vấn",
            value: soldier.trinhDoHocVan,
            icon: GraduationCap,
            color: "orange"
        }
    ];

    const militaryFields = [
        {
            label: "Cấp bậc",
            value: soldier.tenCapBac,
            icon: Shield,
            color: "blue"
        },
        {
            label: "Chức vụ",
            value: soldier.tenChucVu,
            icon: Briefcase,
            color: "purple"
        },
        {
            label: "Đơn vị",
            value: soldier.tenDonVi,
            icon: Building2,
            color: "green"
        }
    ];

    const statusItems = [
        {
            label: "Đảng viên",
            active: soldier.laDangVien,
            icon: Flag
        },
        {
            label: "Đoàn viên",
            active: soldier.laDoanVien,
            icon: Users
        }
    ];

    const InfoItem = ({ item }) => {
        const Icon = item.icon;

        return (
            <div className="soldier-info-item">
                <div className={`soldier-info-icon ${item.color}`}>
                    <Icon size={19} strokeWidth={2} />
                </div>

                <div className="soldier-info-content">
                    <span>{item.label}</span>
                    <strong>{item.value || "Chưa cập nhật"}</strong>
                </div>
            </div>
        );
    };

    const requiredFields = [
        soldier.hoTen,
        soldier.ngaySinh,
        soldier.queQuan,
        soldier.danToc,
        soldier.trinhDoHocVan,
        soldier.tenCapBac,
        soldier.tenChucVu,
        soldier.tenDonVi
    ];

    const isComplete = requiredFields.filter(
        value => value !== undefined && value !== null && value !== ""
    ).length;

    const totalFields = requiredFields.length;
    const completion = Math.round((isComplete / totalFields) * 100);

    return (
        <section className="soldier-profile">

            {/* HEADER */}
            <div className="soldier-profile-header">
                <div className="soldier-profile-heading">
                    <div className="soldier-profile-main-icon">
                        <Shield size={27} />
                    </div>

                    <div>
                        <span className="soldier-profile-eyebrow">
                            HỒ SƠ CÁ NHÂN
                        </span>

                        <h3>THÔNG TIN CƠ BẢN QUÂN NHÂN</h3>

                        <p>Thông tin lý lịch và đặc điểm chính trị quân nhân</p>
                    </div>
                </div>

                <div className="soldier-profile-status">
                    <span className="status-dot" />
                    Đang quản lý
                </div>
            </div>

            {/* SOLDIER IDENTITY */}
            <div className="soldier-identity">
                <SoldierAvatar soldier={soldier} />

                <div className="soldier-identity-details">
                    <h2>{soldier.hoTen || "Chưa cập nhật họ tên"}</h2>

                    <div className="soldier-identity-meta">
                        <span>
                            <Shield size={15} />
                            {soldier.tenCapBac || "Chưa cập nhật cấp bậc"}
                        </span>

                        <span>
                            <Briefcase size={15} />
                            {soldier.tenChucVu || "Chưa cập nhật chức vụ"}
                        </span>
                    </div>
                </div>

                <div className="soldier-identity-unit">
                    <Building2 size={17} />
                    <span>{soldier.tenDonVi || "Chưa cập nhật đơn vị"}</span>
                </div>
            </div>

            {/* PERSONAL INFORMATION */}
            <div className="soldier-section">
                <div className="soldier-section-title">
                    <div className="section-title-icon blue">
                        <Contact size={18} />
                    </div>

                    <div>
                        <h4>Thông tin cá nhân</h4>
                        <p>Đặc điểm lý lịch cơ bản</p>
                    </div>
                </div>

                <div className="soldier-info-grid">
                    {personalFields.map(item => (
                        <InfoItem key={item.label} item={item} />
                    ))}
                </div>
            </div>

            {/* MILITARY INFORMATION */}
            <div className="soldier-section">
                <div className="soldier-section-title">
                    <div className="section-title-icon green">
                        <Award size={18} />
                    </div>

                    <div>
                        <h4>Thông tin quân nhân</h4>
                        <p>Quân hàm, chức vụ và đơn vị công tác</p>
                    </div>
                </div>

                <div className="soldier-info-grid military-grid">
                    {militaryFields.map(item => (
                        <InfoItem key={item.label} item={item} />
                    ))}
                </div>
            </div>

            {/* POLITICAL STATUS */}
            <div className="soldier-section">
                <div className="soldier-section-title">
                    <div className="section-title-icon orange">
                        <Star size={18} />
                    </div>

                    <div>
                        <h4>Thành phần chính trị - xã hội</h4>
                        <p>Tình trạng tham gia tổ chức</p>
                    </div>
                </div>

                <div className="soldier-status-grid">
                    {statusItems.map(item => {
                        const Icon = item.icon;

                        return (
                            <div className="soldier-status-item" key={item.label}>
                                <div className={`status-icon ${item.active ? "active" : ""}`}>
                                    <Icon size={21} />
                                </div>

                                <div className="status-info">
                                    <span>{item.label}</span>

                                    <strong>
                                        {item.active
                                            ? item.label
                                            : `Chưa là ${item.label.toLowerCase()}`}
                                    </strong>
                                </div>

                                <span className={`status-badge ${item.active ? "success" : "neutral"}`}>
                                    {item.active ? (
                                        <>
                                            <CheckCircle2 size={13} /> Có
                                        </>
                                    ) : (
                                        <>
                                            <XCircle size={13} /> Không
                                        </>
                                    )}
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* PROFILE COMPLETION */}
            <div className="soldier-completion">
                <div className="completion-header">
                    <div>
                        <Fingerprint size={17} />
                        <strong>Mức độ hoàn thiện hồ sơ</strong>
                    </div>

                    <strong className="completion-percent">
                        {completion}%
                    </strong>
                </div>

                <div className="completion-track">
                    <div
                        className="completion-progress"
                        style={{ width: `${completion}%` }}
                    />
                </div>

                <span>
                    Đã cập nhật {isComplete}/{totalFields} trường thông tin cơ bản
                </span>
            </div>

        </section>
    );
}
