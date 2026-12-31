import pool from "@/lib/db";

export async function GET() {
    try {
        const [result] = await pool.query("SELECT 1 AS connected");

        return Response.json({
            success: true,
            message: "Database connected successfully!",
            data: result
        });

    } catch (error) {
        console.error("Database Error:", error);

        return Response.json({
            success: false,
            message: "Database connection failed!",
            error: error.message
        }, { status: 500 });
    }
}