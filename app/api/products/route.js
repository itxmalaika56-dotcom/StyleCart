import pool from "@/lib/db";

// GET: All products fetch karna
export async function GET() {
    try {
        const [products] = await pool.query(
            "SELECT * FROM products ORDER BY id DESC"
        );

        return Response.json({
            success: true,
            products
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Products fetch nahi ho sake."
        }, { status: 500 });
    }
}

// POST: New product add karna
export async function POST(request) {
    try {
        const body = await request.json();

        const { name, category, description, price, stock, image } = body;

        if (!name || !category || price === undefined) {
            return Response.json({
                success: false,
                message: "Name, category aur price required hain."
            }, { status: 400 });
        }

        const [result] = await pool.query(
            `INSERT INTO products 
            (name, category, description, price, stock, image)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                name,
                category,
                description || "",
                price,
                stock || 0,
                image || null
            ]
        );

        return Response.json({
            success: true,
            message: "Product successfully added!",
            productId: result.insertId
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Product add nahi ho saka."
        }, { status: 500 });
    }
}

// PUT: Product update karna
export async function PUT(request) {
    try {
        const body = await request.json();

        const { id, name, category, description, price, stock, image, status } = body;

        if (!id || !name || !category || price === undefined) {
            return Response.json({
                success: false,
                message: "Required information missing."
            }, { status: 400 });
        }

        await pool.query(
            `UPDATE products
             SET name = ?, category = ?, description = ?,
                 price = ?, stock = ?, image = ?, status = ?
             WHERE id = ?`,
            [
                name,
                category,
                description || "",
                price,
                stock || 0,
                image || null,
                status || "Active",
                id
            ]
        );

        return Response.json({
            success: true,
            message: "Product updated successfully!"
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Product update failed."
        }, { status: 500 });
    }
}

// DELETE: Product delete karna
export async function DELETE(request) {
    try {
        const { id } = await request.json();

        if (!id) {
            return Response.json({
                success: false,
                message: "Product ID required."
            }, { status: 400 });
        }

        await pool.query(
            "DELETE FROM products WHERE id = ?",
            [id]
        );

        return Response.json({
            success: true,
            message: "Product deleted successfully!"
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Product delete failed."
        }, { status: 500 });
    }
}