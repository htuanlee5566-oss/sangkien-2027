
import { useEffect, useMemo, useState } from "react";
import axios from "axios";

import ProfileTabs from "./ProfileTabs";
import EvaluationCard from "./EvaluationCard";
import SoldierInfo from "./SoldierInfo";
import PartyEvaluation from "./PartyEvaluation";
import DisciplineTracking from "./DisciplineTracking";
import PermissionManagement from "./PermissionManagement";
import DisciplineCompliance from "./DisciplineCompliance";
import IdeologyTracking from "./IdeologyTracking";
import PoliticalResults from "./PoliticalResults";
import SoldierScoring from "./SoldierScoring";
import CareerHistory from "./CareerHistory";

const API_URL = "http://localhost:3000";

const INITIAL_PROFILE_DATA = {
  danhgia: [],
  lichsucongtac: [],
  tutuong: [],
  khenthuongkyluat: [],
  giaoducchinhtri: [],
  nhanxetdangvien: [],
  nhiemvu: [],
  donvi: [],
  capbac: [],
  chucvu: [],
  ketquakiemtra: [],
  chamdiem: [],
  nhiemvu: [],
};

export default function ProfileContent({
  soldier,
  activeTab,
  onTabChange,
}) {
  const [profileData, setProfileData] = useState(INITIAL_PROFILE_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!soldier?.id) {
      setProfileData(INITIAL_PROFILE_DATA);
      setError("");
      return;
    }

    let cancelled = false;

    const fetchProfileData = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {
          quannhanId: soldier.id,
        };

        const [
          danhgia,
          lichsucongtac,
          tutuong,
          khenthuongkyluat,
          giaoducchinhtri,
          nhanxetdangvien,
          nhiemvu,
          donvi,
          capbac,
          chucvu,
          ketquakiemtra,
        ] = await Promise.all([
          axios.get(`${API_URL}/danhgia`, { params }),
          axios.get(`${API_URL}/lichsucongtac`, { params }),
          axios.get(`${API_URL}/tutuong`, { params }),
          axios.get(`${API_URL}/khenthuongkyluat`, { params }),
          axios.get(`${API_URL}/giaoducchinhtri`, { params }),
          axios.get(`${API_URL}/nhanxetdangvien`, { params }),
          axios.get(`${API_URL}/nhiemvu`, { params }),

          // Danh mục tra cứu
          axios.get(`${API_URL}/donvi`),
          axios.get(`${API_URL}/capbac`),
          axios.get(`${API_URL}/chucvu`),

          // Kết quả kiểm tra các mặt công tác
          axios.get(`${API_URL}/ketquakiemtra`),
        ]);

        if (cancelled) return;

        setProfileData({
          danhgia: danhgia.data,
          lichsucongtac: lichsucongtac.data,
          tutuong: tutuong.data,
          khenthuongkyluat: khenthuongkyluat.data,
          giaoducchinhtri: giaoducchinhtri.data,
          nhanxetdangvien: nhanxetdangvien.data,
          nhiemvu: nhiemvu.data,
          donvi: donvi.data,
          capbac: capbac.data,
          chucvu: chucvu.data,
          ketquakiemtra: ketquakiemtra.data,
        });

      } catch (err) {
        console.error("Lỗi tải hồ sơ quân nhân:", err);

        if (!cancelled) {
          setError(
            "Không thể tải dữ liệu hồ sơ quân nhân. Vui lòng kiểm tra JSON Server."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProfileData();

    return () => {
      cancelled = true;
    };
  }, [soldier?.id]);

  // Không có quân nhân được chọn
  if (!soldier) {
    return (
      <main className="content-panel">
        <div className="empty-profile">
          Không có dữ liệu quân nhân để hiển thị.
        </div>
      </main>
    );
  }

  // Tra cứu danh mục
  const soldierDetail = useMemo(() => ({
    ...soldier,

    tenCapBac:
      profileData.capbac.find(
        item => String(item.id) === String(soldier.capBacId)
      )?.tenCapBac || "",

    tenChucVu:
      profileData.chucvu.find(
        item => String(item.id) === String(soldier.chucVuId)
      )?.tenChucVu || "",

    tenDonVi:
      profileData.donvi.find(
        item => String(item.id) === String(soldier.donViId)
      )?.tenDonVi || "",

  }), [
    soldier,
    profileData.capbac,
    profileData.chucvu,
    profileData.donvi,
  ]);

  // Lịch sử công tác đã chuyển ID thành tên
  const careerHistory = useMemo(() => {
    return profileData.lichsucongtac.map(item => ({
      ...item,

      tenDonVi:
        profileData.donvi.find(
          dv => String(dv.id) === String(item.donViId)
        )?.tenDonVi || "",

      tenCapBac:
        profileData.capbac.find(
          cb => String(cb.id) === String(item.capBacId)
        )?.tenCapBac || "",

      tenChucVu:
        profileData.chucvu.find(
          cv => String(cv.id) === String(item.chucVuId)
        )?.tenChucVu || "",
    }));
  }, [
    profileData.lichsucongtac,
    profileData.donvi,
    profileData.capbac,
    profileData.chucvu,
  ]);

  // Hiển thị nội dung từng tab
  const renderTabContent = () => {
    if (loading) {
      return (
        <div className="empty-profile">
          Đang tải dữ liệu hồ sơ quân nhân...
        </div>
      );
    }

    if (error) {
      return (
        <div className="empty-profile">
          {error}
        </div>
      );
    }

    switch (activeTab) {

      // THÔNG TIN QUÂN NHÂN
      case "soldier":
        return (
          <>
            <SoldierInfo soldier={soldierDetail} />

            <CareerHistory
              items={careerHistory}
            />
          </>
        );

      // ĐÁNH GIÁ QUÂN NHÂN
      case "evaluation":
        return (
          <EvaluationCard
            soldier={soldierDetail}
            evaluations={profileData.danhgia}
            ideologyRecords={profileData.tutuong}
            politicalEducation={profileData.giaoducchinhtri}
            tasks={profileData.nhiemvu}
          />
        );

      // CHẤM ĐIỂM QUÂN NHÂN
      case "soldierScoring":
        return (
          <SoldierScoring
            soldier={soldierDetail}
          />
        );

      // CÔNG TÁC ĐẢNG, CÔNG TÁC CHÍNH TRỊ
      case "party":
        return (
          <PartyEvaluation
            soldier={soldierDetail}
            records={profileData.khenthuongkyluat}
            partyComments={profileData.nhanxetdangvien}
          />
        );

      // KẾT QUẢ KIỂM TRA CÁC MẶT CÔNG TÁC
      case "politicalEducation":
        return (
          <PoliticalResults
            results={profileData.ketquakiemtra}
            donvi={profileData.donvi}
          />
        );

      // THEO DÕI TƯ TƯỞNG
      case "ideology":
        return (
          <IdeologyTracking
            soldier={soldierDetail}
            records={profileData.tutuong}
          />
        );

      // THEO DÕI KỶ LUẬT
      case "disciplineCompliance":
        return (
          <DisciplineCompliance
            soldier={soldierDetail}
            records={profileData.khenthuongkyluat}
          />
        );

      // NHẬN XÉT ĐẢNG VIÊN KÈM CẶP
      case "discipline":
        return (
          <DisciplineTracking
            soldier={soldierDetail}
            partyComments={profileData.nhanxetdangvien}
          />
        );

      // NHIỆM VỤ ĐƯỢC GIAO
      case "permission":
        return (
          <PermissionManagement
            soldier={soldierDetail}
            tasks={profileData.nhiemvu}
          />
        );

      default:
        return (
          <SoldierInfo soldier={soldierDetail} />
        );
    }
  };

  return (
    <main className="content-panel">

      <div className="content-title">
        HỒ SƠ QUÂN NHÂN - ĐÁNH GIÁ CHẤT LƯỢNG CHÍNH TRỊ
      </div>

      <div className="content-body">
        <ProfileTabs
          activeTab={activeTab}
          onChange={onTabChange}
        />

        {renderTabContent()}
      </div>

    </main>
  );
}
