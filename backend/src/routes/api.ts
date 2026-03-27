import { Router } from "express";
import prisma from "../lib/prisma";

const router = Router();

router.get("/parents", async (_req, res) => {
  const parents = await prisma.parent.findMany();
  res.json(parents);
});

router.post("/parents", async (req, res) => {
  try {
    const parent = await prisma.parent.create({ data: req.body });
    res.status(201).json(parent);
  } catch (error) {
    res.status(400).json({ message: "Lỗi tạo phụ huynh", error });
  }
});

router.post("/students", async (req, res) => {
  try {
    const student = await prisma.student.create({
      data: { ...req.body, dob: new Date(req.body.dob) },
    });
    res.status(201).json(student);
  } catch (error) {
    res.status(400).json({ message: "Lỗi tạo học sinh", error });
  }
});

router.get("/students/:id", async (req, res) => {
  const student = await prisma.student.findUnique({
    where: { id: Number(req.params.id) },
    include: { parent: true, registrations: { include: { class: true } } },
  });
  if (!student) return res.status(404).json({ message: "Không thấy học sinh" });
  res.json(student);
});

router.post("/classes", async (req, res) => {
  const newClass = await prisma.class.create({ data: req.body });
  res.json(newClass);
});

router.get("/classes", async (req, res) => {
  const { day } = req.query as { day?: string };
  const classes = await prisma.class.findMany({
    where: day ? { dayOfWeek: Number(day) } : {},
    include: { _count: { select: { registrations: true } } },
  });
  res.json(classes);
});

router.post("/classes/:classId/register", async (req, res) => {
  const studentId = Number(req.body.studentId);
  const classId = Number(req.params.classId);

  try {
    const targetClass = await prisma.class.findUnique({
      where: { id: classId },
      include: { registrations: true },
    });

    if (!targetClass)
      return res.status(404).json({ message: "Không tìm thấy lớp" });

    if (targetClass.registrations.length >= targetClass.maxStudents) {
      return res.status(400).json({ message: "Lớp đã đạt sĩ số tối đa" });
    }

    const sub = await prisma.subscription.findFirst({
      where: {
        studentId,
        endDate: { gte: new Date() },
      },
    });

    if (!sub || sub.usedSessions >= sub.totalSessions) {
      return res.status(400).json({ message: "Gói học hết hạn hoặc hết buổi" });
    }

    const conflict = await prisma.classRegistration.findFirst({
      where: {
        studentId,
        class: {
          dayOfWeek: targetClass.dayOfWeek,
          timeSlot: targetClass.timeSlot,
        },
      },
    });
    if (conflict) {
      return res
        .status(400)
        .json({ message: "Học sinh đã có lịch học khác vào khung giờ này" });
    }

    const result = await prisma.$transaction([
      prisma.classRegistration.create({ data: { studentId, classId } }),
      prisma.subscription.update({
        where: { id: sub.id },
        data: { usedSessions: { increment: 1 } },
      }),
    ]);

    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ message: "Lỗi đăng ký", error });
  }
});

router.delete("/registrations/:id", async (req, res) => {
  const id = Number(req.params.id);

  try {
    const reg = await prisma.classRegistration.findUnique({
      where: { id },
      include: { class: true, student: { include: { subscriptions: true } } },
    });

    if (!reg)
      return res.status(404).json({ message: "Không tìm thấy lượt đăng ký" });

    const canRefund = true;

    if (canRefund) {
      const sub = reg.student.subscriptions[0];
      if (sub) {
        await prisma.subscription.update({
          where: { id: sub.id },
          data: { usedSessions: { decrement: 1 } },
        });
      }
    }

    await prisma.classRegistration.delete({ where: { id } });
    res.json({
      message: canRefund ? "Đã hủy và hoàn buổi" : "Đã hủy (không hoàn buổi)",
    });
  } catch (error) {
    res.status(500).json({ message: "Lỗi khi hủy", error });
  }
});

export default router;
