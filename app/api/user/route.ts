import { getCurrentUser } from "@/app/lib/auth";
import { prisma } from "@/app/lib/db";
import { Role } from "@prisma/client";
import { Prisma } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    try {
        const user = await getCurrentUser()

        if (!user) {
            return NextResponse.json(
                { error: "Not authorized" },
                { status: 401 }
            )
        }

        const where: Prisma.UserWhereInput = {}
        // Restrict non-admin users
        if (user.role !== Role.ADMIN) {
            where.role = { not: Role.ADMIN }
        }

        // Handle role filter from query
        const searchParams = request.nextUrl.searchParams
        const roleParam = searchParams.get("role")

        if (roleParam && Object.values(Role).includes(roleParam as Role)) {
            where.role = roleParam as Role
        }


        const users = await prisma.user.findMany({
            where,
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true
            },
            orderBy: { createdAt: "desc" }
        })

        return NextResponse.json({ users })

    } catch (error) {
        console.error(error, "Get users error!")
        return NextResponse.json(
            { error: "Internal server error, something went wrong!" },
            { status: 500 }
        )
    }
}
