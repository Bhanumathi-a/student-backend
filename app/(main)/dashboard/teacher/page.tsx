import TeacherDashboard from "@/app/components/dashboard/TeacherDashboard"
import { checkUserPermission, getCurrentUser } from "@/app/lib/auth"
import { prisma } from "@/app/lib/db"
import { transformUsers, transformClassesData } from "@/app/lib/util"
import { Role } from "@prisma/client"
import { redirect } from "next/navigation"

const TeacherPage = async () => {
  const user = await getCurrentUser()
  if (!user || !checkUserPermission(user, Role.TEACHER)) {
    redirect("/unauthorized")
  }

  //fetch data for teacher dashboard

  const [prismaUsers, prismaClasses, prismaStudents] = await Promise.all([
    prisma.user.findMany({
      orderBy: {
        createdAt: "desc",
      },
    }),
    prisma.class.findMany({
      include: {
        students: {
          include: {
            user: true,
          },
        },
      },
    }),
    prisma.student.findMany({
      include: {
        user: true,
        class: true,
      },
    }),
  ])
  const allUsers = transformUsers(prismaUsers)

  const allClasses = transformClassesData(prismaClasses)

  const allStudents = prismaStudents
  return (
    <TeacherDashboard
      allUsers={allUsers}
      allClasses={allClasses}
      allStudents={allStudents}
      currentUser={user}
    />
  )
}
export default TeacherPage
