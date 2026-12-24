
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ShieldCheck,
    User,
    Lock,
    Eye,
    EyeOff
} from "lucide-react";

import "./Login.css";
import { useAuth } from "../../hooks/useAuth";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    // Trạng thái xử lý đăng nhập
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // AuthContext
    const { login } = useAuth();

    // Điều hướng
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        if (!username.trim() || !password) {
            setError("Vui lòng nhập đầy đủ tài khoản và mật khẩu!");
            return;
        }

        try {
            setSubmitting(true);

            await login(username, password);

            navigate("/dashboard", { replace: true });

        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Đăng nhập thất bại!"
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-background" />

            <div className="login-card">
                <div className="login-logo">
                    <img width={100} height={100} src="/logo.png" alt="" />
                </div>

                <h1>QUẢN LÝ QUÂN NHÂN</h1>

                <p className="subtitle">
                    HỆ THỐNG QUẢN LÝ VÀ ĐÁNH GIÁ CHẤT LƯỢNG
                </p>

                <form onSubmit={handleLogin}>
                    <h2>ĐĂNG NHẬP HỆ THỐNG</h2>

                    <label>Tên đăng nhập</label>

                    <div className="input-box">
                        <User size={19} />

                        <input
                            type="text"
                            placeholder="Nhập tên đăng nhập"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <label>Mật khẩu</label>

                    <div className="input-box">
                        <Lock size={19} />

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Nhập mật khẩu"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            className="eye-btn"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword
                                ? <EyeOff size={19} />
                                : <Eye size={19} />
                            }
                        </button>
                    </div>

                    {/* Hiển thị lỗi */}
                    {error && (
                        <p className="login-error">
                            {error}
                        </p>
                    )}

                    <div className="login-options">
                        <label className="remember">
                            <input type="checkbox" />
                            Ghi nhớ đăng nhập
                        </label>

                        <span>Quên mật khẩu?</span>
                    </div>

                    <button
                        type="submit"
                        className="login-btn"
                        disabled={submitting}
                    >
                        {submitting
                            ? "ĐANG ĐĂNG NHẬP..."
                            : "ĐĂNG NHẬP"
                        }
                    </button>
                </form>

                <div className="login-footer">
                    © 2026 - HỆ THỐNG QUẢN LÝ QUÂN NHÂN
                </div>
            </div>
        </div>
    );
}
