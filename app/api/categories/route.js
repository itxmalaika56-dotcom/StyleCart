import pool from "@/lib/db";

// GET: Fetch all categories
export async function GET() {
    try {
        const [categories] = await pool.query(
            "SELECT * FROM categories ORDER BY id DESC"
        );

        return Response.json({
            success: true,
            categories
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Categories fetch failed."
        }, { status: 500 });
    }
}

// POST: Add new category
export async function POST(request) {
    try {
        const body = await request.json();

        const { name, description } = body;

        if (!name || !name.trim()) {
            return Response.json({
                success: false,
                message: "Category name is required."
            }, { status: 400 });
        }

        const [result] = await pool.query(
            `INSERT INTO categories (name, description)
             VALUES (?, ?)`,
            [name.trim(), description || ""]
        );

        return Response.json({
            success: true,
            message: "Category added successfully!",
            categoryId: result.insertId
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Category add failed."
        }, { status: 500 });
    }
}

// PUT: Update category
export async function PUT(request) {
    try {
        const body = await request.json();

        const { id, name, description, status } = body;

        if (!id) {
            return Response.json({
                success: false,
                message: "Category ID is required."
            }, { status: 400 });
        }

        await pool.query(
            `UPDATE categories
             SET name = ?, description = ?, status = ?
             WHERE id = ?`,
            [name, description || "", status || "Active", id]
        );

        return Response.json({
            success: true,
            message: "Category updated successfully!"
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Category update failed."
        }, { status: 500 });
    }
}

// DELETE: Delete category
export async function DELETE(request) {
    try {
        const { id } = await request.json();

        if (!id) {
            return Response.json({
                success: false,
                message: "Category ID is required."
            }, { status: 400 });
        }

        await pool.query(
            "DELETE FROM categories WHERE id = ?",
            [id]
        );

        return Response.json({
            success: true,
            message: "Category deleted successfully!"
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Category delete failed."
        }, { status: 500 });
    }
}