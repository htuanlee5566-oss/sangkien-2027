
import { useEffect, useState } from "react";
import { User, CheckCircle2 } from "lucide-react";

export default function SoldierAvatar({ soldier }) {
    const [imageError, setImageError] = useState(false);

    useEffect(() => {
        setImageError(false);
    }, [soldier?.id, soldier?.anhDaiDien]);

    const avatarUrl = soldier?.anhDaiDien;

    return (
        <div className="soldier-avatar">
            {avatarUrl ? (
                <img
                    width={'100%'}
                    height={'100%'}
                    src={avatarUrl}
                    alt={`Ảnh quân nhân ${soldier?.hoTen || ""}`}
                    className="soldier-avatar-img"
                    onError={() => setImageError(true)}
                />
            ) : (
                <div className="soldier-avatar-placeholder">
                    <User size={34} />
                </div>
            )}

            <span className="soldier-avatar-check">
                <CheckCircle2 size={15} />
            </span>
        </div>
    );
}
