
import { useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import ProfileContent from "../../components/profile/ProfileContent";
import { useSoldiers } from "../../hooks/useSoldiers";

export default function Dashboard() {
  const {
    soldiers,
    selectedSoldier,
    selectedId,
    keyword,
    setKeyword,
    selectSoldier,
    statistics,
    loading,
    error
  } = useSoldiers();

  const [activeTab, setActiveTab] = useState("soldier");

  if (loading) {
    return <div className="p-6">Đang tải dữ liệu quân nhân...</div>;
  }

  if (error) {
    return <div className="p-6 text-red-500">{error}</div>;
  }

  return (
    <DashboardLayout
      sidebarProps={{
        statistics,
        soldiers,
        selectedId,
        keyword,
        onKeywordChange: setKeyword,
        onSelect: selectSoldier
      }}
    >
      <ProfileContent
        soldier={selectedSoldier}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />
    </DashboardLayout>
  );
}
