Danh sách API Documentation (CURL)

### A. Quản lý Phụ huynh & Học sinh
# Tạo Phụ huynh:
curl -X POST http://localhost:3000/api/parents -H "Content-Type: application/json" -d '{"name": "Nguyen Van A", "phone": "0901234567", "email": "a@gmail.com"}'

# Tạo Học sinh (parentId = 1):
curl -X POST http://localhost:3000/api/students -H "Content-Type: application/json" -d '{"name": "Nguyen An", "dob": "2015-05-20", "parentId": 1}'

# Xem chi tiết Học sinh (kèm Parent):
curl http://localhost:3000/api/students/1


### B. Quản lý Lớp học
# Tạo lớp mới:
curl -X POST http://localhost:3000/api/classes -H "Content-Type: application/json" -d '{"name": "Toán Tư Duy", "subject": "Math", "dayOfWeek": 1, "timeSlot": "08:00-10:00", "teacherName": "Thay Tung", "maxStudents": 15}'


# Lấy danh sách lớp theo ngày (Thứ 2 = 1):
curl http://localhost:3000/api/classes?day=1


### C. hiệp vụ Đăng ký & Hủy
# Đăng ký vào lớp (classId = 1, studentId = 1):
curl -X POST http://localhost:3000/api/classes/1/register -H "Content-Type: application/json" -d '{"studentId": 1}'

# Hủy đăng ký (Hoàn buổi nếu > 24h):
curl -X DELETE http://localhost:3000/api/registrations/1