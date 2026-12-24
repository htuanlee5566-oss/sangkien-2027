
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
    Award,
    TrendingDown,
    Wallet,
    ClipboardList,
    CheckCircle2,
    Clock,
    AlertCircle,
    CalendarDays,
    RefreshCw,
    UserRound,
    Target,
} from "lucide-react";
import "./SoldierScoring.css";

const API_URL = "http://localhost:3000";
const MAX_SCORE = 100;

const getCurrentMonth = () =>
    String(new Date().getMonth() + 1).padStart(2, "0");

const getCurrentYear = () =>
    String(new Date().getFullYear());

const formatDate = (date) => {
    if (!date) return "--";

    const parsed = new Date(`${date}T00:00:00`);

    return Number.isNaN(parsed.getTime())
        ? date
        : parsed.toLocaleDateString("vi-VN");
};

const normalizeText = (value) =>
    String(value || "")
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

const getTaskStatus = (task) => {
    const result = normalizeText(task.ketQua);
    const completion = normalizeText(task.mucDoHoanThanh);
    const value = `${result} ${completion}`;

    if (
        value.includes("chua hoan thanh") ||
        value.includes("chua thuc hien") ||
        value.includes("khong hoan thanh") ||
        value.includes("khong dat")
    ) {
        return "Chưa hoàn thành";
    }

    if (
        value.includes("hoan thanh tot") ||
        value.includes("tot")
    ) {
        return "Hoàn thành tốt";
    }

    if (
        value.includes("dang thuc hien") ||
        value.includes("dang tien hanh")
    ) {
        return "Đang thực hiện";
    }

    if (
        value.includes("hoan thanh") ||
        value.includes("da hoan thanh") ||
        value.includes("dat yeu cau")
    ) {
        return "Đã hoàn thành";
    }

    return "Chưa cập nhật";
};

const getStatusClass = (status) => {
    switch (status) {
        case "Hoàn thành tốt":
            return "scp-status-good";
        case "Đã hoàn thành":
            return "scp-status-completed";
        case "Đang thực hiện":
            return "scp-status-progress";
        case "Chưa hoàn thành":
            return "scp-status-unfinished";
        default:
            return "scp-status-pending";
    }
};

const getRecordMonth = (record) => {
    if (record.thang) {
        return String(record.thang).padStart(2, "0");
    }

    return record.ngayViPham
        ? record.ngayViPham.slice(5, 7)
        : "";
};

const getRecordYear = (record) => {
    if (record.nam) {
        return String(record.nam);
    }

    return record.ngayViPham
        ? record.ngayViPham.slice(0, 4)
        : "";
};

export default function SoldierScoring({ soldier }) {
    const [records, setRecords] = useState([]);
    const [tasks, setTasks] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [month, setMonth] = useState(getCurrentMonth());
    const [year, setYear] = useState(getCurrentYear());

    // Tải dữ liệu khi quân nhân được chọn thay đổi.
    useEffect(() => {
        if (!soldier?.id) {
            setRecords([]);
            setTasks([]);
            setLoading(false);
            return;
        }

        let active = true;

        const fetchPersonalData = async () => {
            try {
                setLoading(true);
                setError("");

                const [recordRes, taskRes] = await Promise.all([
                    axios.get(`${API_URL}/chamdiem`),
                    axios.get(`${API_URL}/nhiemvu`),
                ]);

                if (!active) return;

                const soldierRecords = (recordRes.data || []).filter(
                    (item) =>
                        String(item.quannhanId) === String(soldier.id)
                );

                const soldierTasks = (taskRes.data || []).filter(
                    (item) =>
                        String(item.quannhanId) === String(soldier.id)
                );

                setRecords(soldierRecords);
                setTasks(soldierTasks);
            } catch (err) {
                console.error("Lỗi tải dữ liệu cá nhân:", err);

                if (active) {
                    setError(
                        "Không thể tải dữ liệu chấm điểm và nhiệm vụ của quân nhân."
                    );
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        fetchPersonalData();

        return () => {
            active = false;
        };
    }, [soldier?.id]);

    // Bản ghi trừ điểm trong tháng đang chọn.
    const monthlyRecords = useMemo(() => {
        return records
            .filter(
                (record) =>
                    getRecordMonth(record) === month &&
                    getRecordYear(record) === year
            )
            .sort((a, b) =>
                String(b.ngayViPham || "").localeCompare(
                    String(a.ngayViPham || "")
                )
            );
    }, [records, month, year]);

    const totalDeduction = useMemo(
        () =>
            monthlyRecords.reduce(
                (total, item) => total + Number(item.diemTru || 0),
                0
            ),
        [monthlyRecords]
    );

    const remainingScore = Math.max(
        0,
        MAX_SCORE - totalDeduction
    );

    const taskStatistics = useMemo(() => {
        const completed = tasks.filter((task) => {
            const status = getTaskStatus(task);
            return (
                status === "Đã hoàn thành" ||
                status === "Hoàn thành tốt"
            );
        }).length;

        const inProgress = tasks.filter(
            (task) => getTaskStatus(task) === "Đang thực hiện"
        ).length;

        const unfinished = tasks.filter(
            (task) => getTaskStatus(task) === "Chưa hoàn thành"
        ).length;

        const notUpdated = tasks.filter(
            (task) => getTaskStatus(task) === "Chưa cập nhật"
        ).length;

        const completedWell = tasks.filter(
            (task) => getTaskStatus(task) === "Hoàn thành tốt"
        ).length;

        return {
            total: tasks.length,
            completed,
            completedWell,
            inProgress,
            unfinished,
            notUpdated,
        };
    }, [tasks]);

    const sortedTasks = useMemo(() => {
        const priority = {
            "Đang thực hiện": 1,
            "Chưa hoàn thành": 2,
            "Chưa cập nhật": 3,
            "Đã hoàn thành": 4,
            "Hoàn thành tốt": 5,
        };

        return [...tasks].sort((a, b) => {
            const statusA = getTaskStatus(a);
            const statusB = getTaskStatus(b);

            return (
                (priority[statusA] || 9) -
                (priority[statusB] || 9)
            );
        });
    }, [tasks]);

    if (!soldier) {
        return (
            <div className="scp-empty-page">
                <UserRound size={38} />
                <h3>Chưa lựa chọn quân nhân</h3>
                <p>
                    Vui lòng chọn một quân nhân tại danh sách bên cạnh
                    để xem kết quả chấm điểm và nhiệm vụ.
                </p>
            </div>
        );
    }

    return (
        <div className="soldier-scoring-page">
            {/* HEADER CÁ NHÂN */}
            <div className="scp-header">
                <div className="scp-header-main">
                    <div className="scp-breadcrumb">
                        HỒ SƠ QUÂN NHÂN / ĐÁNH GIÁ KẾT QUẢ RÈN LUYỆN
                    </div>

                    <div className="scp-person">
                        <div className="scp-avatar">
                            {soldier.anhDaiDien ? (
                                <img
                                    src={soldier.anhDaiDien}
                                    alt={soldier.hoTen}
                                />
                            ) : (
                                <UserRound size={28} />
                            )}
                        </div>

                        <div>
                            <h2>{soldier.hoTen}</h2>
                            <p>
                                {soldier.soHieu || soldier.id}
                                {" · "}
                                {soldier.tenCapBac || ""}
                                {" · "}
                                {soldier.tenChucVu || ""}
                            </p>
                            <span>
                                {soldier.tenDonVi || ""}
                            </span>
                        </div>
                    </div>
                </div>

                <button
                    className="scp-refresh"
                    onClick={() => {
                        setMonth(getCurrentMonth());
                        setYear(getCurrentYear());
                    }}
                    title="Về tháng hiện tại"
                >
                    <RefreshCw size={16} />
                    Tháng hiện tại
                </button>
            </div>

            {/* KỲ CHẤM ĐIỂM */}
            <div className="scp-period">
                <div className="scp-period-label">
                    <CalendarDays size={19} />
                    <div>
                        <strong>KẾT QUẢ CHẤM ĐIỂM CÁ NHÂN</strong>
                        <span>Theo dõi điểm rèn luyện theo tháng</span>
                    </div>
                </div>

                <div className="scp-period-controls">
                    <select
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                    >
                        {Array.from({ length: 12 }, (_, index) => {
                            const value = String(index + 1).padStart(2, "0");

                            return (
                                <option key={value} value={value}>
                                    Tháng {index + 1}
                                </option>
                            );
                        })}
                    </select>

                    <select
                        value={year}
                        onChange={(e) => setYear(e.target.value)}
                    >
                        {[...new Set([
                            getCurrentYear(),
                            ...records.map((item) => getRecordYear(item)),
                        ])]
                            .filter(Boolean)
                            .sort((a, b) => b.localeCompare(a))
                            .map((item) => (
                                <option key={item} value={item}>
                                    Năm {item}
                                </option>
                            ))}
                    </select>
                </div>
            </div>

            {error && (
                <div className="scp-error">
                    <AlertCircle size={18} />
                    {error}
                </div>
            )}

            {loading ? (
                <div className="scp-loading">
                    <RefreshCw size={22} />
                    <span>Đang tải dữ liệu quân nhân...</span>
                </div>
            ) : (
                <>
                    {/* ĐIỂM CÁ NHÂN */}
                    <section className="scp-score-section">
                        <div className="scp-section-heading">
                            <div>
                                <h3>KẾT QUẢ CHẤM ĐIỂM</h3>
                                <p>
                                    Tháng {Number(month)}/{year}
                                </p>
                            </div>
                            <span className="scp-score-scale">
                                Thang điểm 100
                            </span>
                        </div>

                        <div className="scp-score-grid">
                            <div className="scp-score-card scp-start-card">
                                <div className="scp-score-card-top">
                                    <div className="scp-score-icon blue">
                                        <Award size={23} />
                                    </div>
                                    <span>ĐIỂM ĐẦU THÁNG</span>
                                </div>

                                <div className="scp-score-value">
                                    100
                                    <small>/100</small>
                                </div>

                                <p>Mức điểm khởi đầu trong tháng</p>
                            </div>

                            <div className="scp-score-card scp-deduction-card">
                                <div className="scp-score-card-top">
                                    <div className="scp-score-icon red">
                                        <TrendingDown size={23} />
                                    </div>
                                    <span>ĐIỂM BỊ TRỪ</span>
                                </div>

                                <div className="scp-score-value deduction">
                                    -{totalDeduction}
                                    <small> điểm</small>
                                </div>

                                <p>
                                    {monthlyRecords.length} lượt ghi nhận vi phạm
                                </p>
                            </div>

                            <div className="scp-score-card scp-remaining-card">
                                <div className="scp-score-card-top">
                                    <div className="scp-score-icon green">
                                        <Wallet size={23} />
                                    </div>
                                    <span>ĐIỂM CÒN LẠI</span>
                                </div>

                                <div className="scp-score-value remaining">
                                    {remainingScore}
                                    <small>/100</small>
                                </div>

                                <p>
                                    {remainingScore >= 90
                                        ? "Kết quả rèn luyện tốt"
                                        : remainingScore >= 80
                                            ? "Kết quả rèn luyện khá"
                                            : remainingScore >= 65
                                                ? "Cần tiếp tục phấn đấu"
                                                : "Cần nghiêm túc khắc phục"}
                                </p>
                            </div>
                        </div>

                        {/* THANH ĐIỂM */}
                        <div className="scp-score-progress">
                            <div className="scp-progress-heading">
                                <span>Tỷ lệ điểm còn lại</span>
                                <strong>{remainingScore}%</strong>
                            </div>

                            <div className="scp-progress-track">
                                <div
                                    className="scp-progress-fill"
                                    style={{
                                        width: `${remainingScore}%`,
                                    }}
                                />
                            </div>
                        </div>
                    </section>

                    {/* LỊCH SỬ TRỪ ĐIỂM */}
                    <section className="scp-panel">
                        <div className="scp-panel-heading">
                            <div className="scp-panel-title">
                                <div className="scp-panel-icon red">
                                    <TrendingDown size={20} />
                                </div>
                                <div>
                                    <h3>LỊCH SỬ TRỪ ĐIỂM</h3>
                                    <p>
                                        Các nội dung được ghi nhận trong tháng
                                    </p>
                                </div>
                            </div>

                            <span className="scp-count">
                                {monthlyRecords.length} lượt
                            </span>
                        </div>

                        {monthlyRecords.length > 0 ? (
                            <div className="scp-record-list">
                                {monthlyRecords.map((record) => (
                                    <div
                                        className="scp-record-item"
                                        key={record.id}
                                    >
                                        <div className="scp-record-date">
                                            <CalendarDays size={16} />
                                            {formatDate(record.ngayViPham)}
                                        </div>

                                        <div className="scp-record-content">
                                            <strong>
                                                {record.tieuChi || "Nội dung khác"}
                                            </strong>
                                            <p>{record.noiDung || "--"}</p>

                                            <small>
                                                Người ghi nhận:{" "}
                                                {record.nguoiGhiNhan || "--"}
                                                {record.ghiChu
                                                    ? ` · ${record.ghiChu}`
                                                    : ""}
                                            </small>
                                        </div>

                                        <div className="scp-record-deduction">
                                            -{Number(record.diemTru || 0)}
                                            <small>điểm</small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="scp-empty">
                                <CheckCircle2 size={30} />
                                <strong>Chưa có nội dung bị trừ điểm</strong>
                                <span>
                                    Quân nhân chưa có vi phạm được ghi nhận
                                    trong tháng này.
                                </span>
                            </div>
                        )}
                    </section>

                    {/* THỐNG KÊ NHIỆM VỤ */}
                    <section className="scp-panel scp-task-panel">
                        <div className="scp-panel-heading">
                            <div className="scp-panel-title">
                                <div className="scp-panel-icon blue">
                                    <ClipboardList size={21} />
                                </div>
                                <div>
                                    <h3>THEO DÕI THỰC HIỆN NHIỆM VỤ</h3>
                                    <p>
                                        Các nhiệm vụ được giao cho quân nhân
                                    </p>
                                </div>
                            </div>

                            <span className="scp-count">
                                {taskStatistics.total} nhiệm vụ
                            </span>
                        </div>

                        {/* TỔNG HỢP NHIỆM VỤ */}
                        <div className="scp-task-summary">
                            <div className="scp-task-summary-item">
                                <span>Tổng nhiệm vụ</span>
                                <strong>{taskStatistics.total}</strong>
                            </div>

                            <div className="scp-task-summary-item completed">
                                <span>Đã hoàn thành</span>
                                <strong>{taskStatistics.completed}</strong>
                            </div>

                            <div className="scp-task-summary-item progress">
                                <span>Đang thực hiện</span>
                                <strong>{taskStatistics.inProgress}</strong>
                            </div>

                            <div className="scp-task-summary-item unfinished">
                                <span>Chưa hoàn thành</span>
                                <strong>{taskStatistics.unfinished}</strong>
                            </div>
                        </div>

                        {/* DANH SÁCH NHIỆM VỤ */}
                        <div className="scp-task-list-heading">
                            <h4>DANH SÁCH NHIỆM VỤ CÁ NHÂN</h4>
                            <span>
                                Theo dữ liệu nhiệm vụ đã được phân công
                            </span>
                        </div>

                        {sortedTasks.length > 0 ? (
                            <div className="scp-task-list">
                                {sortedTasks.map((task, index) => {
                                    const status = getTaskStatus(task);

                                    return (
                                        <article
                                            className="scp-task-item"
                                            key={task.id || index}
                                        >
                                            <div className="scp-task-index">
                                                {String(index + 1).padStart(2, "0")}
                                            </div>

                                            <div className="scp-task-content">
                                                <div className="scp-task-title">
                                                    <strong>
                                                        {task.tenNhiemVu || "Nhiệm vụ chưa đặt tên"}
                                                    </strong>

                                                    <span
                                                        className={`scp-task-status ${getStatusClass(status)}`}
                                                    >
                                                        {status}
                                                    </span>
                                                </div>

                                                {task.noiDung && (
                                                    <p>{task.noiDung}</p>
                                                )}

                                                <div className="scp-task-meta">
                                                    <span>
                                                        <CalendarDays size={14} />
                                                        Bắt đầu:{" "}
                                                        {formatDate(task.ngayBatDau)}
                                                    </span>

                                                    <span>
                                                        <CalendarDays size={14} />
                                                        Kết thúc:{" "}
                                                        {formatDate(task.ngayKetThuc)}
                                                    </span>
                                                </div>

                                                {task.mucDoHoanThanh && (
                                                    <div className="scp-task-result">
                                                        <Target size={14} />
                                                        Mức độ hoàn thành:{" "}
                                                        <strong>
                                                            {task.mucDoHoanThanh}
                                                        </strong>
                                                    </div>
                                                )}

                                                {task.nhanXet && (
                                                    <div className="scp-task-comment">
                                                        Nhận xét: {task.nhanXet}
                                                    </div>
                                                )}
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="scp-empty">
                                <ClipboardList size={30} />
                                <strong>Chưa có nhiệm vụ được ghi nhận</strong>
                                <span>
                                    Hiện chưa có dữ liệu nhiệm vụ gắn với quân nhân này.
                                </span>
                            </div>
                        )}
                    </section>
                </>
            )}
        </div>
    );
}
