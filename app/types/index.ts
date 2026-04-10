// export enum Role {
//     ADMIN = "ADMIN",
//     TEACHER = "TEACHER",
//     STUDENT = "STUDENT",
//     PARENT = "PARENT",
//     USER = "USER",
// }

import { Role } from "@prisma/client"


export interface User {
    id: string
    name: string
    email: string | null
    role: Role
    createdAt: Date
    updatedAt: Date
}

export interface ClassData {
    id: number
    name: string
    capacity: number
    grade: number
    supervisor: string
    actions: string
    students: []
    createdAt: string
    updatedAt: string
    code: string
}

export interface AuthContextType {
    user: User | null;
    login: (formData: FormData) => void
    logout: () => void
    hasPermission: (requiredRole: Role) => boolean

}

export type SafeUser = Omit<User, "password">
