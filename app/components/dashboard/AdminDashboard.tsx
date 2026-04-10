"use client"

import { apiClient } from "@/app/lib/apiClient"
import { ClassData, User } from "@/app/types"
import { Role } from "@prisma/client"
import Image from "next/image"
import Link from "next/link"
import { useTransition } from "react"
import Header from "../layout/Header"
import { useAuth } from "@/app/provider/AuthProvider"
import StatsCard from "@/app/components/UI/StatsCard"

interface AdminDashboardProps {
  users: User[]
  //   classData: ClassData[]
  currentUser: User
}

const AdminDashboard = ({ users, currentUser }: AdminDashboardProps) => {
  const { logout } = useAuth()
  const [isPending, startTransision] = useTransition()
  const stats = [
    {
      label: "Total Users",
      count: users.length,
    },
    {
      label: "Students",
      count: users.filter((u) => u.role === Role.STUDENT).length,
    },
    {
      label: "Teachers",
      count: users.filter((u) => u.role === Role.TEACHER).length,
    },
    {
      label: "Parents",
      count: users.filter((u) => u.role === Role.PARENT).length,
    },
    {
      label: "Admins",
      count: users.filter((u) => u.role === Role.ADMIN).length,
    },
  ]

  //handle class assignment
  //   const handleClassAssignment = async (userId: string, classId: string) => {
  //     startTransision(async () => {
  //       try {
  //         await apiClient.assignStudentToClass(userId, classId)
  //         window.location.reload()
  //       } catch (error) {
  //         alert(
  //           error instanceof Error
  //             ? error.message
  //             : "Error updating class assignment",
  //         )
  //       }
  //     })
  //   }

  //handle role assignment
  const handleRoleAssignment = async (userId: string, newRole: Role) => {
    if (userId === currentUser.id) {
      alert("You can not change your own role")
      return
    }
    startTransision(async () => {
      try {
        await apiClient.updateUserRole(userId, newRole)
        window.location.reload()
      } catch (error) {
        alert(
          error instanceof Error
            ? error.message
            : "Error updating class assignment",
        )
      }
    })
  }

  return (
    <>
      {/* <Header users={users || null} /> */}
      <div className='h-screen flex'>
        <div className='w-[14%] md:w-[8%] lg:w-[16%] xl:w-[14%] p-4'>
          <Link href='/' className='global-flex-center lg:justify-start  gap-2'>
            {/* <Image src='/laxora.png' alt='Laxora' width={32} height={32} /> */}
            <span className='hidden lg:block'>
              <Image src='/laxora.png' alt='Laxora' width={150} height={95} />
            </span>
          </Link>
          menu goes here
          {/* <Menu /> */}
        </div>
        <div className='w-[86%] md:w-[92%] lg:w-[84%] xl-w-[86%] bg-[#f7f8fa] overflow-y-auto flex flex-col'>
          <button onClick={logout}>Logout</button>

          <div className='flex p-4 flex-col gap-4 md:flex-row'>
            <div className='w-full lg:w-2/3 flex flex-col gap-8'>
              {/* Stats block */}
              <div className='flex gap-4 justify-between items-center flex-wrap'>
                <div className='flex flex-row gap-4 flex-wrap'>
                  {stats.map((stat) => (
                    <StatsCard
                      key={stat.label}
                      label={stat.label}
                      count={stat.count}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div>
            <table className='table-auto w-3/4'>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email id</th>
                  <th>Role</th>
                  <th>Change Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>
                      <div>{user.role}</div>
                    </td>
                    <td>
                      <div>
                        <div className='mt-2 grid grid-cols-1'>
                          <select
                            value={user.role}
                            onChange={(e) =>
                              handleRoleAssignment(
                                user.id,
                                e.target.value as Role,
                              )
                            }
                            disabled={isPending || user.id === currentUser.id}
                            className='col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6'>
                            <option value={Role.STUDENT}>Student</option>
                            <option value={Role.TEACHER}>Teacher</option>
                            <option value={Role.PARENT}>Parent</option>
                            <option value={Role.ADMIN}>Admin</option>
                          </select>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminDashboard
