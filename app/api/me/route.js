import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import pool from "@/lib/db";
import { verifySessionToken } from "@/lib/auth";

export async function GET() {
    try {
        // Browser ki session cookie read karna
        const cookieStore = await cookies();
        const token = cookieStore.get("stylecart_session")?.value;

        if (!token) {
            return NextResponse.json({
                success: false,
                message: "Please login first."
            }, { status: 401 });
        }

        // Token verify karna
        const session = await verifySessionToken(token);

        if (!session) {
            return NextResponse.json({
                success: false,
                message: "Session expired. Please login again."
            }, { status: 401 });
        }

        // Customer database se fetch karna
        const [customers] = await pool.query(
            `SELECT id, name, email, phone, status
             FROM customers
             WHERE id = ?`,
            [session.customerId]
        );

        if (customers.length === 0 || customers[0].status !== "Active") {
            return NextResponse.json({
                success: false,
                message: "Customer account not found or inactive."
            }, { status: 401 });
        }

        return NextResponse.json({
            success: true,
            customer: customers[0]
        });

    } catch (error) {
        console.error("Session Error:", error);

        return NextResponse.json({
            success: false,
            message: "Unable to verify session."
        }, { status: 500 });
    }
}