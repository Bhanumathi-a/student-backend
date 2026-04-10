import ParentDashboard from "@/app/components/dashboard/ParentDashboard"

import { checkUserPermission, getCurrentUser } from "@/app/lib/auth"
import { prisma } from "@/app/lib/db"
import { Role } from "@prisma/client"
import { redirect } from "next/navigation"

const ParentPage = async () => {
  const user = await getCurrentUser()
  if (!user || !checkUserPermission(user, Role.PARENT)) {
    redirect("/unauthorized")
  }

  //fetch data for teacher dashboard

  const [prismaUsers, prismaClasses] = await Promise.all([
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
  return <ParentDashboard />
  //   return <TeacherDashboard users={prismaUsers} currentUser={user} />
}
export default ParentPage
