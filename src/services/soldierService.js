// Nơi tập trung các lời gọi API khi kết nối backend.
// Ví dụ: export const getSoldiers = () => axiosClient.get("/api/accounts");
export const soldierEndpoints = {
  list: "/api/accounts",
  detail: (id) => `/api/accounts/${id}`
};
