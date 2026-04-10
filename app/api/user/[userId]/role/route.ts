import { checkUserPermission, getCurrentUser } from "@/app/lib/auth";
import { prisma } from "@/app/lib/db";
// import { Role } from "@/app/types";
import { Role } from "@prisma/client"
import { NextRequest, NextResponse } from "next/server";


export async function PATCH(request: NextRequest, context: { params: Promise<{ userId: string }> }) {
    try {
        const { userId } = await context.params
        const currentUser = await getCurrentUser()

        if (!currentUser || !checkUserPermission(currentUser, Role.ADMIN)) {
            return NextResponse.json({
                error: "You are not authorized to assign a role!"
            }, { status: 401 })
        }

        // prevent user from changing their role
        if (userId === currentUser.id) {
            return NextResponse.json({
                error: "You can not change your role!"
            }, { status: 401 })
        }
        const { role } = await request.json() as { role: Role }

        // validate role

        // const validateRole = [Role.STUDENT, Role.TEACHER, Role.PARENT]

        // if (!validateRole.includes(role)) {
        //     return NextResponse.json({
        //         error: "Invalid role or you can not have more than one admin role"
        //     }, { status: 404 })
        // }

        //update user role assignment
        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                role,
            }

        })

        return NextResponse.json({
            user: updatedUser,
            message: `User role updated to ${role} successfully!`
        })
    } catch (error) {
        console.error(`Role assignment error: ${error}`)
        if (error instanceof Error && error.message.includes("Records to update class not found")) {
            return NextResponse.json({
                error: "Student not found!"
            }, { status: 404 })
        }
        return NextResponse.json({
            error: "Internal server error, something went wrong!"
        }, { status: 500 })
    }

}

