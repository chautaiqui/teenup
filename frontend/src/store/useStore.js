import { create } from "zustand";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000/api";
const api = axios.create({ baseURL: API_BASE });

export const useStore = create((set, get) => ({
  classes: [],
  parents: [],
  loading: false,

  fetchClasses: async (day) => {
    set({ loading: true });
    try {
      const res = await api.get(`/classes?day=${day}`);
      set({ classes: res.data });
    } catch {
      /* no-op */
    } finally {
      set({ loading: false });
    }
  },

  fetchParents: async () => {
    try {
      const res = await api.get("/parents");
      set({ parents: res.data });
    } catch {
      console.error("Lỗi lấy danh sách phụ huynh");
    }
  },

  createParent: async (data) => {
    try {
      await api.post("/parents", data);
      alert("Tạo phụ huynh thành công!");
    } catch {
      alert("Lỗi tạo phụ huynh");
    }
  },

  createStudent: async (data) => {
    try {
      await api.post("/students", { ...data, parentId: Number(data.parentId) });
      alert("Tạo học sinh thành công!");
    } catch {
      alert("Lỗi tạo học sinh");
    }
  },

  registerStudent: async (studentId, classId, day) => {
    try {
      await api.post(`/classes/${classId}/register`, { studentId });
      alert("Đăng ký thành công!");
      get().fetchClasses(day);
    } catch (err) {
      alert(err?.response?.data?.message || "Lỗi đăng ký");
    }
  },
}));
