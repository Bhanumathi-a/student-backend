import { PrismaClient, Role } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
    console.log("🌱 Starting database seed...")

    // 1️⃣ Create Grades
    const grades = await Promise.all([
        prisma.grade.create({ data: { level: 1 } }),
        prisma.grade.create({ data: { level: 2 } }),
        prisma.grade.create({ data: { level: 3 } }),
    ])

    console.log("✅ Grades created")

    // 2️⃣ Create Classes
    const classes = await Promise.all([
        prisma.class.create({
            data: {
                id: "1A",
                name: "1A",
                capacity: 30,
                code: "CLASS-1A",
                gradeId: grades[0].id,
            },
        }),
        prisma.class.create({
            data: {
                id: "2A",
                name: "2A",
                capacity: 30,
                code: "CLASS-2A",
                gradeId: grades[1].id,
            },
        }),
    ])

    console.log("✅ Classes created")

    // 3️⃣ Create Users
    const sampleUsers = [
        {
            name: "Admin User",
            email: "admin@school.com",
            role: Role.ADMIN,
        },
        {
            name: "Student User",
            email: "student@school.com",
            role: Role.STUDENT,
        },
    ]

    for (const userData of sampleUsers) {
        await prisma.user.create({
            data: {
                name: userData.name,
                email: userData.email,
                password: await bcrypt.hash("123456", 10),
                role: userData.role,
            },
        })
    }

    console.log("✅ Users created")
    console.log("🎉 Database seeded successfully!")
}

main()
    .catch((e) => {
        console.error("❌ Seeding error:", e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
