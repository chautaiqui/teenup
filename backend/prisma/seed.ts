const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  console.log("Start seeding...");

  await prisma.classRegistration.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.student.deleteMany();
  await prisma.class.deleteMany();
  await prisma.parent.deleteMany();

  const parent1 = await prisma.parent.create({
    data: {
      name: "Nguyen Van A",
      phone: "0901234567",
      email: "vana@gmail.com",
    },
  });
  const parent2 = await prisma.parent.create({
    data: { name: "Le Thi B", phone: "0907654321", email: "thib@gmail.com" },
  });

  const student1 = await prisma.student.create({
    data: {
      name: "Nguyen An",
      dob: new Date("2015-05-20"),
      parentId: parent1.id,
    },
  });
  const student2 = await prisma.student.create({
    data: {
      name: "Nguyen Binh",
      dob: new Date("2016-08-15"),
      parentId: parent1.id,
    },
  });
  const student3 = await prisma.student.create({
    data: { name: "Le Chi", dob: new Date("2017-01-10"), parentId: parent2.id },
  });

  await prisma.subscription.create({
    data: {
      studentId: student1.id,
      packageName: "Gói Cơ Bản",
      totalSessions: 10,
      usedSessions: 2,
      endDate: new Date("2026-12-31"),
    },
  });

  await prisma.subscription.create({
    data: {
      studentId: student2.id,
      packageName: "Gói Thử Nghiệm",
      totalSessions: 1,
      usedSessions: 1,
      endDate: new Date("2026-12-31"),
    },
  });

  await prisma.class.createMany({
    data: [
      {
        name: "Toán Tư Duy 01",
        subject: "Math",
        dayOfWeek: 1,
        timeSlot: "08:00-10:00",
        teacherName: "Thay Tung",
        maxStudents: 2,
      },
      {
        name: "Tiếng Anh Giao Tiếp",
        subject: "English",
        dayOfWeek: 1,
        timeSlot: "08:00-10:00",
        teacherName: "Cô Lan",
        maxStudents: 15,
      },
      {
        name: "Lập trình Scratch",
        subject: "Coding",
        dayOfWeek: 3,
        timeSlot: "14:00-16:00",
        teacherName: "Thầy Cảnh",
        maxStudents: 20,
      },
    ],
  });

  console.log("Seeding finished.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
