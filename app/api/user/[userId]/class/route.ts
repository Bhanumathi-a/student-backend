import { checkUserPermission, getCurrentUser } from "@/app/lib/auth";
import { prisma } from "@/app/lib/db";
import { Role } from "@prisma/client"
import { NextRequest, NextResponse } from "next/server";


export async function PATCH(request: NextRequest, context: { params: Promise<{ userId: string }> }) {
    try {
        const { userId } = await context.params
        const user = await getCurrentUser()

        if (!user || !checkUserPermission(user, Role.ADMIN)) {
            return NextResponse.json({
                error: "You are not authorized to assign a class!"
            }, { status: 401 })
        }
        const { classId } = await request.json()

        if (classId) {
            const classData = await prisma.class.findUnique({
                where: { id: classId }
            })

            if (!classData) {
                return NextResponse.json({
                    error: "Class not found"
                }, { status: 404 })
            }

        }
        //update student class assignment
        const updatedStudent = await prisma.student.update({
            where: { userId: userId },
            data: {
                classId: classId
            },
            include: {
                class: true
            }
        })

        return NextResponse.json({
            student: updatedStudent,
            message: classId ? "Student assigned to a class successfully!" : "Student removed from class successfully!"
        })
    } catch (error) {
        console.error(`Class assignment error: ${error}`)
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