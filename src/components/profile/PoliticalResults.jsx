
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  RefreshCw,
  CalendarDays,
  ClipboardCheck,
  Users,
  TrendingUp,
  Eye,
  X,
  Award,
  BarChart3,
} from "lucide-react";
import "./PoliticalResults.css";

const API_URL = "http://localhost:3000";

const ASPECTS = [
  { key: "quanSu", label: "Quân sự" },
  { key: "hauCanKyThuat", label: "Hậu cần - kỹ thuật" },
  { key: "chinhTri", label: "Chính trị" },
  { key: "theLuc", label: "Thể lực" },
];

const PERIODS = [
  {
    group: "6 THÁNG ĐẦU NĂM",
    items: Array.from({ length: 6 }, (_, i) => ({
      id: `T${String(i + 1).padStart(2, "0")}`,
      name: `Tháng ${i + 1}`,
    })),
  },
  {
    group: "KIỂM TRA 6 THÁNG ĐẦU NĂM",
    items: [
      { id: "SO_KET_6_THANG", name: "Kiểm tra 6 tháng đầu năm" },
    ],
  },
  {
    group: "6 THÁNG CUỐI NĂM",
    items: Array.from({ length: 6 }, (_, i) => ({
      id: `T${String(i + 7).padStart(2, "0")}`,
      name: `Tháng ${i + 7}`,
    })),
  },
  {
    group: "KIỂM TRA KẾT THÚC NĂM",
    items: [
      { id: "TONG_KET_NAM", name: "Kiểm tra kết thúc năm" },
    ],
  },
];

const ALL_PERIODS = PERIODS.flatMap((group) => group.items);

const getClassification = (score) => {
  if (score === null || score === undefined) return "Chưa có kết quả";
  if (score >= 90) return "Tốt";
  if (score >= 80) return "Khá";
  if (score >= 65) return "Trung bình";
  return "Yếu";
};

const getAverage = (record) => {
  if (!record) return null;

  const values = ASPECTS
    .map((aspect) => record[aspect.key])
    .filter((value) => value !== "" && value !== null &&
      value !== undefined && Number.isFinite(Number(value)))
    .map(Number);

  if (!values.length) return null;

  return values.reduce((sum, value) => sum + value, 0) / values.length;
};

const formatScore = (value) => {
  if (value === null || value === undefined) return "--";
  return Number(value).toFixed(1);
};

export default function PoliticalResults() {
  const [units, setUnits] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [selectedPeriod, setSelectedPeriod] = useState("T01");
  const [selectedUnit, setSelectedUnit] = useState(null);
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [unitRes, resultRes] = await Promise.all([
        axios.get(`${API_URL}/donvi`),
        axios.get(`${API_URL}/ketquakiemtra`),
      ]);

      setUnits(unitRes.data);
      setRecords(resultRes.data);
    } catch (err) {
      console.error("Lỗi tải kết quả kiểm tra:", err);
      setError(
        "Không thể tải dữ liệu. Hãy kiểm tra JSON Server và collection ketquakiemtra."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Xác định Đại đội 7 và các đơn vị trực thuộc.
  const company = useMemo(() => {
    return units.find(
      (unit) =>
        String(unit.tenDonVi || "").trim().toLowerCase() ===
        "đại đội 7"
    );
  }, [units]);

  const companyUnitIds = useMemo(() => {
    if (!company) return [];

    const ids = new Set([company.id]);
    let changed = true;

    while (changed) {
      changed = false;

      units.forEach((unit) => {
        if (ids.has(unit.donViCha) && !ids.has(unit.id)) {
          ids.add(unit.id);
          changed = true;
        }
      });
    }

    return [...ids];
  }, [company, units]);

  const platoons = useMemo(() => {
    return units.filter(
      (unit) =>
        companyUnitIds.includes(unit.id) &&
        unit.id !== company?.id
    );
  }, [units, companyUnitIds, company]);

  const years = useMemo(() => {
    const values = records
      .map((item) => String(item.nam || ""))
      .filter(Boolean);

    const currentYear = String(new Date().getFullYear());

    return [...new Set([...values, currentYear])]
      .sort((a, b) => b.localeCompare(a));
  }, [records]);

  // Dữ liệu của đợt kiểm tra đang được chọn.
  const periodRecords = useMemo(() => {
    return records.filter(
      (item) =>
        String(item.nam) === year &&
        item.maDot === selectedPeriod &&
        companyUnitIds.includes(item.donViId) &&
        item.donViId !== company?.id
    );
  }, [records, year, selectedPeriod, companyUnitIds, company]);

  // Kết quả của từng trung đội.
  const unitResults = useMemo(() => {
    return platoons.map((unit) => {
      const record = periodRecords.find(
        (item) => item.donViId === unit.id
      );

      const average = getAverage(record);

      return {
        unit,
        record,
        average,
        classification: getClassification(average),
      };
    });
  }, [platoons, periodRecords]);

  // Tổng hợp toàn Đại đội từ các trung đội đã có kết quả.
  const companySummary = useMemo(() => {
    const result = {};

    ASPECTS.forEach((aspect) => {
      const values = unitResults
        .map((item) => item.record?.[aspect.key])
        .filter(
          (value) =>
            value !== "" &&
            value !== null &&
            value !== undefined &&
            Number.isFinite(Number(value))
        )
        .map(Number);

      result[aspect.key] = values.length
        ? values.reduce((sum, value) => sum + value, 0) /
          values.length
        : null;
    });

    const averageValues = ASPECTS
      .map((aspect) => result[aspect.key])
      .filter((value) => value !== null);

    result.average = averageValues.length
      ? averageValues.reduce((sum, value) => sum + value, 0) /
        averageValues.length
      : null;

    return result;
  }, [unitResults]);

  const completedUnits = unitResults.filter(
    (item) => item.record
  ).length;

  const selectedPeriodName =
    ALL_PERIODS.find((item) => item.id === selectedPeriod)?.name ||
    "Đợt kiểm tra";

  const selectedUnitResult = selectedUnit
    ? unitResults.find(
        (item) => item.unit.id === selectedUnit
      )
    : null;

  const renderScore = (score) => (
    <span className={`pr-score ${
      score === null || score === undefined
        ? "pending"
        : score >= 90
          ? "good"
          : score >= 80
            ? "fair"
            : score >= 65
              ? "average"
              : "weak"
    }`}>
      {formatScore(score)}
    </span>
  );

  return (
    <div className="political-results-page">
      <div className="pr-header">
        <div>
          <div className="pr-breadcrumb">
            QUẢN LÝ ĐƠN VỊ / KẾT QUẢ KIỂM TRA
          </div>

          <h2>THỐNG KÊ KẾT QUẢ KIỂM TRA CÁC MẶT CÔNG TÁC</h2>

          <p>
            Theo dõi, tổng hợp kết quả kiểm tra quân sự,
            hậu cần - kỹ thuật, chính trị và thể lực của Đại đội 7.
          </p>
        </div>

        <button
          className="pr-refresh-btn"
          onClick={fetchData}
          disabled={loading}
        >
          <RefreshCw size={16} />
          Làm mới dữ liệu
        </button>
      </div>

      {error && <div className="pr-warning">{error}</div>}

      {!company && !loading && (
        <div className="pr-warning">
          Không tìm thấy Đại đội 7 trong danh mục đơn vị.
          Kiểm tra trường tenDonVi trong collection donvi.
        </div>
      )}

      <div className="pr-period-bar">
        <div className="pr-period-title">
          <CalendarDays size={19} />
          <strong>NĂM KIỂM TRA</strong>
        </div>

        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
        >
          {years.map((item) => (
            <option key={item} value={item}>
              Năm {item}
            </option>
          ))}
        </select>
      </div>

      {/* DANH SÁCH 14 ĐỢT KIỂM TRA */}
      <div className="pr-period-section">
        {PERIODS.map((group) => (
          <div className="pr-period-group" key={group.group}>
            <h3>{group.group}</h3>

            <div className="pr-period-grid">
              {group.items.map((period) => {
                const count = records.filter(
                  (item) =>
                    String(item.nam) === year &&
                    item.maDot === period.id &&
                    companyUnitIds.includes(item.donViId) &&
                    item.donViId !== company?.id
                ).length;

                const active = selectedPeriod === period.id;

                return (
                  <button
                    key={period.id}
                    className={`pr-period-card ${
                      active ? "active" : ""
                    }`}
                    onClick={() => setSelectedPeriod(period.id)}
                  >
                    <span>{period.name}</span>
                    <strong>
                      {count}/{platoons.length}
                    </strong>
                    <small>
                      {count === 0
                        ? "Chưa có kết quả"
                        : count === platoons.length
                          ? "Đã hoàn thành"
                          : "Đang cập nhật"}
                    </small>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* THỐNG KÊ TỔNG QUAN */}
      <div className="pr-stat-grid">
        <div className="pr-stat-card">
          <div className="pr-stat-icon blue">
            <Users size={22} />
          </div>
          <div>
            <span>Số trung đội</span>
            <strong>{platoons.length}</strong>
            <small>Thuộc Đại đội 7</small>
          </div>
        </div>

        <div className="pr-stat-card">
          <div className="pr-stat-icon green">
            <ClipboardCheck size={22} />
          </div>
          <div>
            <span>Đã kiểm tra</span>
            <strong>{completedUnits}</strong>
            <small>Trung đội có kết quả</small>
          </div>
        </div>

        <div className="pr-stat-card">
          <div className="pr-stat-icon orange">
            <CalendarDays size={22} />
          </div>
          <div>
            <span>Chưa kiểm tra</span>
            <strong>{platoons.length - completedUnits}</strong>
            <small>Trung đội chưa có kết quả</small>
          </div>
        </div>

        <div className="pr-stat-card">
          <div className="pr-stat-icon purple">
            <TrendingUp size={22} />
          </div>
          <div>
            <span>Điểm trung bình</span>
            <strong>
              {formatScore(companySummary.average)}
            </strong>
            <small>Toàn Đại đội 7</small>
          </div>
        </div>
      </div>

      {/* KẾT QUẢ CHUNG ĐẠI ĐỘI */}
      <div className="pr-overview-card">
        <div className="pr-section-heading">
          <div>
            <h3>KẾT QUẢ TỔNG HỢP TOÀN ĐẠI ĐỘI</h3>
            <p>
              {selectedPeriodName} - Năm {year}
            </p>
          </div>
          <Award size={22} />
        </div>

        <div className="pr-aspect-grid">
          {ASPECTS.map((aspect) => (
            <div className="pr-aspect-card" key={aspect.key}>
              <span>{aspect.label}</span>
              <strong>
                {formatScore(companySummary[aspect.key])}
              </strong>
              <small>Điểm trung bình</small>
            </div>
          ))}
        </div>

        <div className="pr-company-average">
          <span>ĐIỂM TRUNG BÌNH CHUNG</span>
          <strong>{formatScore(companySummary.average)}</strong>
          <span>
            {getClassification(companySummary.average)}
          </span>
        </div>
      </div>

      {/* BẢNG KẾT QUẢ TỪNG TRUNG ĐỘI */}
      <div className="pr-results-card">
        <div className="pr-results-heading">
          <div>
            <h3>KẾT QUẢ KIỂM TRA THEO TRUNG ĐỘI</h3>
            <p>
              {selectedPeriodName} - Năm {year}
            </p>
          </div>

          <span className="pr-record-count">
            {completedUnits}/{platoons.length} trung đội
          </span>
        </div>

        {loading ? (
          <div className="pr-empty">Đang tải dữ liệu...</div>
        ) : (
          <div className="pr-table-wrapper">
            <table className="pr-table">
              <thead>
                <tr>
                  <th>STT</th>
                  <th>ĐƠN VỊ</th>
                  <th>QUÂN SỰ</th>
                  <th>HẬU CẦN - KỸ THUẬT</th>
                  <th>CHÍNH TRỊ</th>
                  <th>THỂ LỰC</th>
                  <th>ĐIỂM TB</th>
                  <th>XẾP LOẠI</th>
                  <th>CHI TIẾT</th>
                </tr>
              </thead>

              <tbody>
                {unitResults.map((item, index) => (
                  <tr key={item.unit.id}>
                    <td>{index + 1}</td>
                    <td>
                      <strong>{item.unit.tenDonVi}</strong>
                    </td>
                    <td>
                      {renderScore(item.record?.quanSu)}
                    </td>
                    <td>
                      {renderScore(item.record?.hauCanKyThuat)}
                    </td>
                    <td>
                      {renderScore(item.record?.chinhTri)}
                    </td>
                    <td>
                      {renderScore(item.record?.theLuc)}
                    </td>
                    <td>
                      <strong>
                        {formatScore(item.average)}
                      </strong>
                    </td>
                    <td>
                      <span className={`pr-rank-badge ${
                        item.average === null
                          ? "pending"
                          : item.classification
                            .toLowerCase()
                            .replaceAll(" ", "-")
                      }`}>
                        {item.classification}
                      </span>
                    </td>
                    <td>
                      <button
                        className="pr-view-btn"
                        disabled={!item.record}
                        onClick={() =>
                          setSelectedUnit(item.unit.id)
                        }
                      >
                        <Eye size={16} />
                        Xem
                      </button>
                    </td>
                  </tr>
                ))}

                {unitResults.length === 0 && (
                  <tr>
                    <td colSpan="9" className="pr-empty">
                      Chưa có danh sách trung đội trực thuộc Đại đội 7.
                    </td>
                  </tr>
                )}
              </tbody>

              {unitResults.length > 0 && (
                <tfoot>
                  <tr>
                    <td colSpan="2">
                      <strong>TOÀN ĐẠI ĐỘI 7</strong>
                    </td>
                    {ASPECTS.map((aspect) => (
                      <td key={aspect.key}>
                        <strong>
                          {formatScore(companySummary[aspect.key])}
                        </strong>
                      </td>
                    ))}
                    <td>
                      <strong>
                        {formatScore(companySummary.average)}
                      </strong>
                    </td>
                    <td>
                      <span className="pr-rank-badge">
                        {getClassification(companySummary.average)}
                      </span>
                    </td>
                    <td>--</td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        )}
      </div>

      {/* BIỂU ĐỒ SO SÁNH ĐIỂM CÁC MẶT */}
      <div className="pr-overview-card">
        <div className="pr-section-heading">
          <div>
            <h3>SO SÁNH KẾT QUẢ CÁC MẶT CÔNG TÁC</h3>
            <p>Điểm trung bình của Đại đội 7 trong đợt kiểm tra</p>
          </div>
          <BarChart3 size={22} />
        </div>

        <div className="pr-comparison-list">
          {ASPECTS.map((aspect) => {
            const score = companySummary[aspect.key];

            return (
              <div className="pr-comparison-item" key={aspect.key}>
                <div className="pr-comparison-label">
                  <span>{aspect.label}</span>
                  <strong>{formatScore(score)}</strong>
                </div>
                <div className="pr-progress-track">
                  <div
                    className="pr-progress-value"
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, Number(score) || 0)
                      )}%`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHI TIẾT KẾT QUẢ TRUNG ĐỘI */}
      {selectedUnitResult && (
        <div
          className="pr-modal-overlay"
          onClick={() => setSelectedUnit(null)}
        >
          <div
            className="pr-detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pr-modal-header">
              <div>
                <span>CHI TIẾT KẾT QUẢ KIỂM TRA</span>
                <h3>{selectedUnitResult.unit.tenDonVi}</h3>
              </div>

              <button onClick={() => setSelectedUnit(null)}>
                <X size={21} />
              </button>
            </div>

            <p>
              {selectedPeriodName} - Năm {year}
            </p>

            <div className="pr-detail-fields">
              {ASPECTS.map((aspect) => (
                <div className="pr-detail-field" key={aspect.key}>
                  <span>{aspect.label}</span>
                  <p>
                    {formatScore(
                      selectedUnitResult.record?.[aspect.key]
                    )} điểm
                  </p>
                </div>
              ))}
            </div>

            <div className="pr-detail-result">
              <div>
                <span>Điểm trung bình</span>
                <strong>
                  {formatScore(selectedUnitResult.average)}
                </strong>
              </div>
              <div>
                <span>Xếp loại</span>
                <strong>
                  {selectedUnitResult.classification}
                </strong>
              </div>
              <div>
                <span>Ngày kiểm tra</span>
                <strong>
                  {selectedUnitResult.record?.ngayKiemTra || "--"}
                </strong>
              </div>
              <div>
                <span>Người kiểm tra</span>
                <strong>
                  {selectedUnitResult.record?.nguoiKiemTra || "--"}
                </strong>
              </div>
            </div>

            <h4 className="pr-detail-title">NHẬN XÉT</h4>
            <p className="pr-detail-note">
              {selectedUnitResult.record?.nhanXet ||
                "Chưa có nhận xét."}
            </p>

            <div className="pr-modal-footer">
              <button onClick={() => setSelectedUnit(null)}>
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
