import { generateToken, hashPassword } from "@/app/lib/auth";
import { prisma } from "@/app/lib/db";
import { Role } from "@prisma/client";
import { NextRequest, NextResponse } from "next/server";


// important note to remember -> team is not required to create user. team is changed to class 

export async function POST(request: NextRequest) {
    try {
        const { name, email, password, teamCode } = await request.json()
        //validate required  fields
        if (!name || !email || !password) {
            return NextResponse.json({
                error: "Name, email and password required or not valid!"
            }, { status: 400 })
        }

        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json({
                error: "User with this email ID is already exist!"
            }, { status: 409 })
        }

        let teamId: string | undefined
        if (teamCode) {
            const team = await prisma.class.findUnique({
                where: { code: teamCode }
            })
            if (!team) {
                return NextResponse.json({
                    error: "Please enter a valid class name"
                }, { status: 400 })
            }
            teamId = team.id
        }
        const hashedPassword = await hashPassword(password)
        const userCount = await prisma.user.count()
        const role = userCount === 0 ? Role.ADMIN : Role.STUDENT

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role,
                // teamId
            }
        })
        if (role === Role.STUDENT) {
            await prisma.student.create({
                data: {
                    userId: user.id,
                    classId: "1A",
                    gradeId: 1,
                    birthday: new Date(),
                    address: "",
                    bloodType: "O+",
                    gender: "FEMALE"
                }
            })
        }
        //generate token
        const token = generateToken(user.id)
        // create response
        const response = NextResponse.json({
            user: {
                id: user.id,
                email: user.email,
                name: user.name,
                role: user.role,
                token
            }
        })
        //set ""
        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24 * 7
        })
        return response
    } catch (error) {
        console.error(error, "Registration failed!")
        return NextResponse.json({
            error: "Internal server error, something went wrong!"
        }, { status: 500 })

    }
}