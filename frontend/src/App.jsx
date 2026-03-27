import React, { useEffect, useState } from "react";
import { useStore } from "./store/useStore";

const DAYS = [
  { v: 1, l: "Thứ 2" },
  { v: 2, l: "Thứ 3" },
  { v: 4, l: "Thứ 5" },
  { v: 5, l: "Thứ 6" },
  { v: 6, l: "Thứ 7" },
  { v: 0, l: "CN" },
];

function App() {
  const {
    classes,
    fetchClasses,
    registerStudent,
    createParent,
    createStudent,
    parents,
    fetchParents,
    loading,
  } = useStore();
  const [selectedDay, setSelectedDay] = useState(1);
  const [parentForm, setParentForm] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [studentForm, setStudentForm] = useState({
    name: "",
    dob: "",
    parentId: "",
  });

  useEffect(() => {
    fetchClasses(selectedDay);
    fetchParents();
  }, [selectedDay]);

  const handleParentSubmit = async (e) => {
    e.preventDefault();
    await createParent(parentForm);
    setParentForm({ name: "", phone: "", email: "" });
    fetchParents();
  };

  const handleStudentSubmit = async (e) => {
    e.preventDefault();
    if (!studentForm.parentId) return alert("Vui lòng chọn phụ huynh");
    await createStudent(studentForm);
    setStudentForm({ name: "", dob: "", parentId: "" });
  };

  return (
    <div>
      <nav className="navbar">
        <div className="logo">TEENUP LMS</div>
        <div style={{ color: "#94a3b8", fontSize: "12px", fontWeight: "bold" }}>
          PORTAL QUẢN LÝ HỌC VIÊN
        </div>
      </nav>

      <div className="container">
        <div className="main-grid" style={{ marginBottom: "2rem" }}>
          <div
            className="sidebar-card"
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              color: "#1e293b",
            }}
          >
            <h3 style={{ marginBottom: "1rem", color: "#4f46e5" }}>
              1. Tạo Phụ Huynh
            </h3>
            <form
              onSubmit={handleParentSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <input
                className="input-field"
                placeholder="Họ tên phụ huynh"
                value={parentForm.name}
                onChange={(e) =>
                  setParentForm({ ...parentForm, name: e.target.value })
                }
                required
              />
              <input
                className="input-field"
                placeholder="Số điện thoại"
                value={parentForm.phone}
                onChange={(e) =>
                  setParentForm({ ...parentForm, phone: e.target.value })
                }
                required
              />
              <input
                className="input-field"
                placeholder="Email (không bắt buộc)"
                value={parentForm.email}
                onChange={(e) =>
                  setParentForm({ ...parentForm, email: e.target.value })
                }
              />
              <button
                className="btn-reg"
                style={{ background: "#4f46e5" }}
                type="submit"
              >
                Lưu Phụ Huynh
              </button>
            </form>
          </div>

          <div
            className="sidebar-card"
            style={{
              background: "white",
              border: "1px solid #e2e8f0",
              color: "#1e293b",
            }}
          >
            <h3 style={{ marginBottom: "1rem", color: "#10b981" }}>
              2. Tạo Học Sinh
            </h3>
            <form
              onSubmit={handleStudentSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <select
                className="input-field"
                value={studentForm.parentId}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, parentId: e.target.value })
                }
                required
              >
                <option value="">-- Chọn phụ huynh --</option>
                {parents.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} - {p.phone}
                  </option>
                ))}
              </select>
              <input
                className="input-field"
                placeholder="Họ tên học sinh"
                value={studentForm.name}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, name: e.target.value })
                }
                required
              />
              <input
                className="input-field"
                type="date"
                value={studentForm.dob}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, dob: e.target.value })
                }
                required
              />
              <button
                className="btn-reg"
                style={{ background: "#10b981" }}
                type="submit"
              >
                Lưu Học Sinh
              </button>
            </form>
          </div>
        </div>

        <div className="main-grid">
          <div>
            <div className="day-picker">
              {DAYS.map((day) => (
                <button
                  key={day.v}
                  className={`day-btn ${selectedDay === day.v ? "active" : ""}`}
                  onClick={() => setSelectedDay(day.v)}
                >
                  {day.l}
                </button>
              ))}
            </div>
            <h2 style={{ marginBottom: "1.5rem" }}>
              Lịch dạy: {DAYS.find((d) => d.v === selectedDay).l}
            </h2>
            {loading ? (
              <p>Đang tải...</p>
            ) : (
              classes.map((c) => (
                <div key={c.id} className="class-card">
                  <div>
                    <span className="subject-tag">{c.subject}</span>
                    <h3 className="class-name">{c.name}</h3>
                    <div className="class-info">
                      <span>{c.timeSlot}</span> <span>{c.teacherName}</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <div className="siso-box">
                      <p className="siso-label">Sĩ số</p>
                      <p
                        className={`siso-val ${c._count.registrations >= c.maxStudents ? "full" : ""}`}
                      >
                        {c._count.registrations}/{c.maxStudents}
                      </p>
                    </div>
                    <button
                      className="btn-reg"
                      disabled={c._count.registrations >= c.maxStudents}
                      onClick={() => registerStudent(1, c.id, selectedDay)}
                    >
                      Đăng ký (ID:1)
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          <aside>
            <div className="sidebar-card">
              <h3 className="sidebar-title">LOGIC NGHIỆP VỤ</h3>
              <div className="test-item">Chống trùng lịch</div>
              <div className="test-item">Kiểm tra sĩ số</div>
              <div className="test-item">Trừ buổi gói học</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default App;
