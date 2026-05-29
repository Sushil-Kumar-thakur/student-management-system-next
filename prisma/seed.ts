import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  await prisma.student.deleteMany();
  await prisma.user.deleteMany();

  const admin = await prisma.user.create({
    data: {
      name: "Sushil Kumar",
      email: "admin@sms.com",
      password: await bcrypt.hash("admin123", 12),
      role: "admin",
    },
  });

  await prisma.user.create({
    data: {
      name: "Demo Teacher",
      email: "teacher@sms.com",
      password: await bcrypt.hash("teacher123", 12),
      role: "teacher",
    },
  });

  await prisma.student.createMany({
    data: [
      {
        studentId: "STU2025001",
        firstName: "Rahul",
        lastName: "Sharma",
        email: "rahul.sharma@student.com",
        phone: "+91 9876543210",
        dateOfBirth: new Date("2002-05-15"),
        gender: "male",
        course: "B.Tech Computer Science",
        department: "Computer Science",
        enrollmentDate: new Date("2024-08-01"),
        status: "active",
        address: "Shimla, Himachal Pradesh",
        createdById: admin.id,
      },
      {
        studentId: "STU2025002",
        firstName: "Priya",
        lastName: "Verma",
        email: "priya.verma@student.com",
        phone: "+91 9876543211",
        dateOfBirth: new Date("2003-01-20"),
        gender: "female",
        course: "BCA",
        department: "Information Technology",
        enrollmentDate: new Date("2024-08-01"),
        status: "active",
        address: "Delhi, India",
        createdById: admin.id,
      },
      {
        studentId: "STU2025003",
        firstName: "Amit",
        lastName: "Singh",
        email: "amit.singh@student.com",
        phone: "+91 9876543212",
        dateOfBirth: new Date("2001-11-08"),
        gender: "male",
        course: "MBA",
        department: "Business Administration",
        enrollmentDate: new Date("2023-08-01"),
        status: "graduated",
        address: "Mumbai, Maharashtra",
        createdById: admin.id,
      },
      {
        studentId: "STU2025004",
        firstName: "Neha",
        lastName: "Gupta",
        email: "neha.gupta@student.com",
        phone: "+91 9876543213",
        dateOfBirth: new Date("2002-09-12"),
        gender: "female",
        course: "B.Sc Mathematics",
        department: "Science",
        enrollmentDate: new Date("2024-08-01"),
        status: "inactive",
        address: "Jaipur, Rajasthan",
        createdById: admin.id,
      },
      {
        studentId: "STU2025005",
        firstName: "Vikram",
        lastName: "Patel",
        email: "vikram.patel@student.com",
        phone: "+91 9876543214",
        dateOfBirth: new Date("2002-03-25"),
        gender: "male",
        course: "B.Tech Electronics",
        department: "Electronics",
        enrollmentDate: new Date("2024-08-01"),
        status: "active",
        address: "Ahmedabad, Gujarat",
        createdById: admin.id,
      },
    ],
  });

  console.log("PostgreSQL database seeded!");
  console.log("Admin: admin@sms.com / admin123");
  console.log("Teacher: teacher@sms.com / teacher123");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
