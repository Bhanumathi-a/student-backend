import AdminDashboard from "@/app/components/dashboard/AdminDashboard"
import { checkUserPermission, getCurrentUser } from "@/app/lib/auth"
import { prisma } from "@/app/lib/db"
import { transformUser, transformUsers } from "@/app/lib/util"
import { Role } from "@prisma/client"
// import { Role } from "@/app/types"
import { redirect } from "next/navigation"

const AdminPage = async () => {
  const user = await getCurrentUser()
  console.log("ADMIN PAGE USER:", user)
  if (!user || !checkUserPermission(user, Role.ADMIN)) {
    redirect("/unauthorized")
  }
  //fetch data for admin dashboard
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
  const users = transformUsers(prismaUsers)
  return <AdminDashboard users={users} currentUser={user} />
}
export default AdminPage
