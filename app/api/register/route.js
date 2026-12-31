import pool from "@/lib/db";
import bcrypt from "bcryptjs";

export async function POST(request) {
    try {
        const body = await request.json();

        const { name, email, phone, address, password } = body;

        // Required fields check
        if (!name || !email || !password) {
            return Response.json({
                success: false,
                message: "Name, email and password are required."
            }, { status: 400 });
        }

        // Password length check
        if (password.length < 8) {
            return Response.json({
                success: false,
                message: "Password must be at least 8 characters long."
            }, { status: 400 });
        }

        // Email already registered check
        const [existingCustomer] = await pool.query(
            "SELECT id FROM customers WHERE email = ?",
            [email.trim()]
        );

        if (existingCustomer.length > 0) {
            return Response.json({
                success: false,
                message: "This email is already registered."
            }, { status: 409 });
        }

        // Password hashing
        const passwordHash = await bcrypt.hash(password, 12);

        // Customer database mein save karna
        const [result] = await pool.query(
            `INSERT INTO customers
            (name, email, phone, address, password_hash)
            VALUES (?, ?, ?, ?, ?)`,
            [
                name.trim(),
                email.trim(),
                phone || "",
                address || "",
                passwordHash
            ]
        );

        return Response.json({
            success: true,
            message: "Account created successfully!",
            customerId: result.insertId
        }, { status: 201 });

    } catch (error) {
        console.error("Registration Error:", error);

        return Response.json({
            success: false,
            message: "Registration failed."
        }, { status: 500 });
    }
}