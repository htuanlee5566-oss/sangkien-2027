import { UserRound, BriefcaseBusiness, ClipboardList, Shield, Users, Workflow, Brain, BarChart3, ClipboardCheck } from "lucide-react";

const tabs = [
  { id: "soldier", label: "Quân nhân", icon: UserRound },
  { id: "evaluation", label: "Quá trình công tác", icon: BriefcaseBusiness },
  { id: "party", label: "Khen thưởng kỷ luật", icon: ClipboardList },
  { id: "politicalEducation", label: "Kết quả kiểm tra", icon: BarChart3 },
  {
    id: "soldierScoring",
    label: "Chấm điểm quân nhân",
    icon: ClipboardCheck,
  }
];

export default function ProfileTabs({ activeTab, onChange }) {
  return (
    <div className="profile-tabs" role="tablist" aria-label="Các mục hồ sơ">
      {tabs.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          role="tab"
          aria-selected={activeTab === id}
          className={activeTab === id ? "profile-tab active" : "profile-tab"}
          onClick={() => onChange(id)}
        >
          <Icon size={15} /> {label}
        </button>
      ))}
    </div>
  );
}
