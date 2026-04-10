"use client"

import { apiClient } from "@/app/lib/apiClient"
import { ClassData, User } from "@/app/types"
import { Role, Student, Teacher } from "@prisma/client"
import { useTransition } from "react"

interface TeacherDashboardProps {
  allClasses: ClassData[]
  allUsers: User[]
  allStudents: Student[]
  currentUser: User
}

const TeacherDashboard = ({
  allStudents,
  allClasses,
  currentUser,
  allUsers,
}: TeacherDashboardProps) => {
  console.log(allClasses)

  return (
    <div>
      <h1>Teacher Dashboard</h1>

      <h2>Classes</h2>
      {allClasses.map((cls) => (
        <div key={cls.id}>{cls.name}</div>
      ))}

      <h2>Students</h2>
      {allStudents.map((student) => (
        <div key={student.id}>{student.userId}</div>
      ))}

      <h2>Users</h2>
      {allUsers.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

export default TeacherDashboard
