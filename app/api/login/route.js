import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { createSessionToken } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(request) {
    try {
        const body = await request.json();
        const { email, password } = body;

        if (!email || !password) {
            return NextResponse.json({
                success: false,
                message: "Email and password are required."
            }, { status: 400 });
        }

        const [customers] = await pool.query(
            "SELECT * FROM customers WHERE email = ?",
            [email.trim()]
        );

        if (customers.length === 0) {
            return NextResponse.json({
                success: false,
                message: "Invalid email or password."
            }, { status: 401 });
        }

        const customer = customers[0];

        const passwordMatch = await bcrypt.compare(
            password,
            customer.password_hash
        );

        if (!passwordMatch) {
            return NextResponse.json({
                success: false,
                message: "Invalid email or password."
            }, { status: 401 });
        }

        if (customer.status !== "Active") {
            return NextResponse.json({
                success: false,
                message: "Your account is inactive."
            }, { status: 403 });
        }

        // Secure session token
        const token = await createSessionToken(customer);

        const response = NextResponse.json({
            success: true,
            message: "Login successful!",
            customer: {
                id: customer.id,
                name: customer.name,
                email: customer.email
            }
        });

        // Browser mein secure cookie save karna
        response.cookies.set("stylecart_session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 7 * 24 * 60 * 60
        });

        return response;

    } catch (error) {
        console.error("Login Error:", error);

        return NextResponse.json({
            success: false,
            message: "Login failed."
        }, { status: 500 });
    }
}