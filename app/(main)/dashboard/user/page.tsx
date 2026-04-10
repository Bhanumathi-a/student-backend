import AdminDashboard from "@/app/components/dashboard/AdminDashboard"
import { checkUserPermission, getCurrentUser } from "@/app/lib/auth"
import { prisma } from "@/app/lib/db"
import { Role } from "@prisma/client"
import { redirect } from "next/navigation"

const AdminPage = async () => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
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
  return <AdminDashboard users={prismaUsers} currentUser={user} />
}
export default AdminPage
