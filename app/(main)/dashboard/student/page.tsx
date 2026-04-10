import StudentDashboard from "@/app/components/dashboard/StudentDashboard"
import { checkUserPermission, getCurrentUser } from "@/app/lib/auth"
import { prisma } from "@/app/lib/db"
import { Role } from "@prisma/client"
import { redirect } from "next/navigation"

const StudentPage = async () => {
  const user = await getCurrentUser()
  if (!user || !checkUserPermission(user, Role.STUDENT)) {
    redirect("/unauthorized")
  }
  //fetch data for admin dashboard
  const [prismaUsers, prismaTeams] = await Promise.all([
    prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.class.findMany({
      include: {
        students: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                role: true,
              },
            },
          },
        },
      },
    }),
  ])

  return <StudentDashboard />
}
export default StudentPage
