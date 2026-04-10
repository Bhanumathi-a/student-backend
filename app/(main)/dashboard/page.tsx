import { getCurrentUser } from "@/app/lib/auth"
import { Role } from "@prisma/client"
import { redirect } from "next/navigation"

const DashboardLayout = async () => {
  const user = await getCurrentUser()
  if (!user) {
    redirect("/login")
  }
  // redirect based on user role

  switch (user.role) {
    case Role.ADMIN:
      redirect("/dashboard/admin")
    case Role.STUDENT:
      redirect("/dashboard/student")
    case Role.TEACHER:
      redirect("/dashboard/teacher")
    default:
      redirect("/dashboard/user")
  }
}
export default DashboardLayout
