import { ClassData, User } from "@/app/types"
import { User as PrismaUser, Class as PrismaClass, Role, Prisma } from "@prisma/client"


//simple trasformation function that handles the actual prisma response

export function transformUser(user: PrismaUser): User {
    return {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
    }
}

export function transformUsers(users: PrismaUser[]): User[] {
    return users.map(transformUser)
}

export function transformClassData(classData: any): ClassData {
    return {
        id: classData.id,
        name: classData.name,
        capacity: classData.capacity,
        grade: classData.grade,
        supervisor: classData.supervisor,
        actions: classData.actions,
        students: classData.students,
        createdAt: classData.createdAt,
        updatedAt: classData.updatedAt,
        code: classData.code
    }
}

export function transformClassesData(classesData: PrismaClass[]): ClassData[] {
    return classesData.map(transformClassData)
}