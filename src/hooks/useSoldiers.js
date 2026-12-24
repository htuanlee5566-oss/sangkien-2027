
import { useEffect, useMemo, useState } from "react";

const API_URL = "http://localhost:3000";

export function useSoldiers() {
  const [allSoldiers, setAllSoldiers] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [keyword, setKeyword] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Lấy dữ liệu từ JSON Server
  useEffect(() => {
    const controller = new AbortController();

    async function fetchSoldiers() {
      try {
        setLoading(true);
        setError(null);

        const [soldierRes, rankRes, positionRes, unitRes] =
          await Promise.all([
            fetch(`${API_URL}/quannhan`, {
              signal: controller.signal
            }),
            fetch(`${API_URL}/capbac`, {
              signal: controller.signal
            }),
            fetch(`${API_URL}/chucvu`, {
              signal: controller.signal
            }),
            fetch(`${API_URL}/donvi`, {
              signal: controller.signal
            })
          ]);

        if (
          !soldierRes.ok ||
          !rankRes.ok ||
          !positionRes.ok ||
          !unitRes.ok
        ) {
          throw new Error("Không thể tải dữ liệu từ máy chủ");
        }

        const [soldierData, rankData, positionData, unitData] =
          await Promise.all([
            soldierRes.json(),
            rankRes.json(),
            positionRes.json(),
            unitRes.json()
          ]);

        // Ghép thông tin quân nhân với các danh mục
        const mappedSoldiers = soldierData.map((soldier) => {
          const rank = rankData.find(
            (item) => item.id === soldier.capBacId
          );

          const position = positionData.find(
            (item) => item.id === soldier.chucVuId
          );

          const unit = unitData.find(
            (item) => item.id === soldier.donViId
          );

          return {
            ...soldier,

            // Các trường tương thích với giao diện cũ
            fullName: soldier.hoTen,
            rank: rank?.tenCapBac ?? "",
            militaryId: soldier.soHieu,
            position: position?.tenChucVu ?? "",
            unit: unit?.tenDonVi ?? "",

            // Giữ thêm dữ liệu liên kết
            capBac: rank ?? null,
            chucVu: position ?? null,
            donVi: unit ?? null
          };
        });

        setAllSoldiers(mappedSoldiers);

        // Chọn quân nhân đầu tiên khi tải dữ liệu
        setSelectedId((currentId) => {
          if (
            currentId &&
            mappedSoldiers.some((item) => item.id === currentId)
          ) {
            return currentId;
          }

          return mappedSoldiers[0]?.id ?? null;
        });
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Đã xảy ra lỗi khi tải dữ liệu");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchSoldiers();

    return () => controller.abort();
  }, []);

  // Tìm kiếm quân nhân
  const filteredSoldiers = useMemo(() => {
    const normalized = keyword.trim().toLocaleLowerCase("vi");

    if (!normalized) return allSoldiers;

    return allSoldiers.filter((soldier) =>
      [
        soldier.fullName,
        soldier.rank,
        soldier.militaryId,
        soldier.position,
        soldier.unit,
        soldier.queQuan
      ].some((value) =>
        String(value ?? "")
          .toLocaleLowerCase("vi")
          .includes(normalized)
      )
    );
  }, [allSoldiers, keyword]);

  // Quân nhân đang được chọn
  const selectedSoldier =
    allSoldiers.find((soldier) => soldier.id === selectedId) ??
    filteredSoldiers[0] ??
    null;

  // Thống kê trên toàn bộ quân nhân, không phụ thuộc từ khóa tìm kiếm
  const statistics = useMemo(() => [
    {
      id: "total",
      label: "Tổng quân nhân",
      value: allSoldiers.length,
      tone: "blue"
    },
    {
      id: "siQuan",
      label: "Sĩ quan",
      value: allSoldiers.filter(
        item => item.loaiQuanNhan === "Sĩ quan"
      ).length,
      tone: "purple"
    },
    {
      id: "qncn",
      label: "QNCN",
      value: allSoldiers.filter(
        item => item.loaiQuanNhan === "Quân nhân chuyên nghiệp"
      ).length,
      tone: "green"
    },
    {
      id: "hsqBs",
      label: "HSQ - BS",
      value: allSoldiers.filter(
        item => item.loaiQuanNhan === "Hạ sĩ quan - Binh sĩ"
      ).length,
      tone: "orange"
    },
    {
      id: "dangVien",
      label: "Đảng viên",
      value: allSoldiers.filter(
        item => item.laDangVien === true
      ).length,
      tone: "red"
    },
    {
      id: "doanVien",
      label: "Đoàn viên",
      value: allSoldiers.filter(
        item => item.laDoanVien === true
      ).length,
      tone: "cyan"
    },
    {
      id: "dangCongTac",
      label: "Đang công tác",
      value: allSoldiers.filter(
        item => item.trangThai === "Đang công tác"
      ).length,
      tone: "blue"
    },
    {
      id: "choXuatNgu",
      label: "Chờ xuất ngũ",
      value: allSoldiers.filter(
        item => item.trangThai === "Chờ xuất ngũ"
      ).length,
      tone: "orange"
    }
  ], [allSoldiers]);

  function selectSoldier(id) {
    setSelectedId(id);
  }

  return {
    soldiers: filteredSoldiers,
    allSoldiers,
    selectedSoldier,
    selectedId,
    keyword,
    setKeyword,
    selectSoldier,
    statistics,
    loading,
    error
  };
}
