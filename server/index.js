
import jsonServer from "json-server";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ========================================
// KHỞI TẠO SERVER
// ========================================

const server = jsonServer.create();

const router = jsonServer.router(
    path.join(__dirname, "../db", "database.json")
);

const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// ========================================
// HÀM LẤY DỮ LIỆU
// ========================================

function getCollection(name) {
    return router.db.get(name).value() || [];
}

// ========================================
// API ĐĂNG NHẬP
// ========================================

server.post("/auth/login", (req, res) => {
    try {
        const { username, password } = req.body || {};

        if (!username || !password) {
            return res.status(400).json({
                message: "Vui lòng nhập tài khoản và mật khẩu!"
            });
        }

        const users = getCollection("users");

        const user = users.find(
            item =>
                item.username === username &&
                item.password === password
        );

        if (!user) {
            return res.status(401).json({
                message: "Tài khoản hoặc mật khẩu không chính xác!"
            });
        }

        if (user.status === false) {
            return res.status(403).json({
                message: "Tài khoản đã bị khóa!"
            });
        }

        return res.status(200).json({
            message: "Đăng nhập thành công!",
            user: {
                id: user.id,
                username: user.username,
                fullName: user.fullName,
                rank: user.rank,
                role: user.role,
                avatar: user.avatar
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Lỗi máy chủ!"
        });
    }
});

// ========================================
// API THÔNG TIN NGƯỜI DÙNG
// ========================================

server.get("/auth/me", (req, res) => {
    return res.status(200).json({
        message: "API hoạt động bình thường!"
    });
});

// ========================================
// API ĐĂNG XUẤT
// ========================================

server.post("/auth/logout", (req, res) => {
    return res.status(200).json({
        message: "Đăng xuất thành công!"
    });
});

// ========================================
// API DANH SÁCH QUÂN NHÂN
// ========================================

server.get("/api/accounts", (req, res) => {
    try {
        const accounts = getCollection("quannhan");

        return res.status(200).json(accounts);

    } catch (error) {
        console.error("Get accounts error:", error);

        return res.status(500).json({
            message: "Không thể lấy danh sách quân nhân!"
        });
    }
});

// ========================================
// API CHI TIẾT QUÂN NHÂN
// ========================================

server.get("/api/accounts/:id", (req, res) => {
    try {
        const account = getCollection("quannhan").find(
            item => String(item.id) === String(req.params.id)
        );

        if (!account) {
            return res.status(404).json({
                message: "Không tìm thấy quân nhân!"
            });
        }

        return res.status(200).json(account);

    } catch (error) {
        console.error("Get account error:", error);

        return res.status(500).json({
            message: "Không thể lấy thông tin quân nhân!"
        });
    }
});

// ========================================
// API THỐNG KÊ QUÂN NHÂN
// TRẢ VỀ ARRAY ĐỒNG BỘ FRONTEND
// ========================================

server.get("/api/statistics", (req, res) => {
    try {
        const soldiers = getCollection("quannhan");

        const statistics = [
            {
                id: "total",
                label: "Tổng quân nhân",
                value: soldiers.length,
                tone: "blue"
            },
            {
                id: "siQuan",
                label: "Sĩ quan",
                value: soldiers.filter(
                    item => item.loaiQuanNhan === "Sĩ quan"
                ).length,
                tone: "purple"
            },
            {
                id: "qncn",
                label: "QNCN",
                value: soldiers.filter(
                    item => item.loaiQuanNhan === "Quân nhân chuyên nghiệp"
                ).length,
                tone: "green"
            },
            {
                id: "hsqBs",
                label: "HSQ - BS",
                value: soldiers.filter(
                    item => item.loaiQuanNhan === "Hạ sĩ quan - Binh sĩ"
                ).length,
                tone: "orange"
            },
            {
                id: "dangVien",
                label: "Đảng viên",
                value: soldiers.filter(
                    item => item.laDangVien === true
                ).length,
                tone: "red"
            },
            {
                id: "doanVien",
                label: "Đoàn viên",
                value: soldiers.filter(
                    item => item.laDoanVien === true
                ).length,
                tone: "cyan"
            }
        ];

        return res.status(200).json(statistics);

    } catch (error) {
        console.error("Statistics error:", error);

        return res.status(500).json({
            message: "Không thể lấy dữ liệu thống kê!"
        });
    }
});

// ========================================
// API DANH SÁCH ĐƠN VỊ
// ========================================

server.get("/api/donvi", (req, res) => {
    return res.status(200).json(getCollection("donvi"));
});

// ========================================
// API DANH SÁCH CẤP BẬC
// ========================================

server.get("/api/capbac", (req, res) => {
    return res.status(200).json(getCollection("capbac"));
});

// ========================================
// API DANH SÁCH CHỨC VỤ
// ========================================

server.get("/api/chucvu", (req, res) => {
    return res.status(200).json(getCollection("chucvu"));
});

// ========================================
// BẢO VỆ DỮ LIỆU NGƯỜI DÙNG
// ========================================

server.use((req, res, next) => {
    if (
        req.path === "/users" ||
        req.path.startsWith("/users/")
    ) {
        return res.status(403).json({
            message: "Không có quyền truy cập dữ liệu tài khoản!"
        });
    }

    next();
});

// ========================================
// JSON SERVER
// ========================================

server.use(router);

// ========================================
// XỬ LÝ LỖI
// ========================================

server.use((err, req, res, next) => {
    console.error("Server error:", err);

    return res.status(500).json({
        message: "Đã xảy ra lỗi máy chủ!"
    });
});

// ========================================
// KHỞI ĐỘNG SERVER
// ========================================

server.listen(3000, () => {
    console.log("=================================");
    console.log("BACKEND: http://localhost:3000");
    console.log("---------------------------------");
    console.log("AUTH:");
    console.log("POST /auth/login");
    console.log("GET  /auth/me");
    console.log("POST /auth/logout");
    console.log("---------------------------------");
    console.log("QUAN NHAN:");
    console.log("GET /quannhan");
    console.log("GET /api/accounts");
    console.log("GET /api/accounts/:id");
    console.log("---------------------------------");
    console.log("THONG KE:");
    console.log("GET /api/statistics");
    console.log("---------------------------------");
    console.log("DANH MUC:");
    console.log("GET /donvi");
    console.log("GET /capbac");
    console.log("GET /chucvu");
    console.log("=================================");
});
