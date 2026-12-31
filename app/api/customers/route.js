import pool from "@/lib/db";

// GET: All customers fetch karna
export async function GET() {
    try {
        const [customers] = await pool.query(
            "SELECT * FROM customers ORDER BY id DESC"
        );

        return Response.json({
            success: true,
            customers
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Customers fetch failed."
        }, { status: 500 });
    }
}


// POST: New customer add karna
export async function POST(request) {
    try {
        const body = await request.json();

        const { name, email, phone, address } = body;

        if (!name || !email) {
            return Response.json({
                success: false,
                message: "Name and email are required."
            }, { status: 400 });
        }

        const [result] = await pool.query(
            `INSERT INTO customers
            (name, email, phone, address)
            VALUES (?, ?, ?, ?)`,
            [
                name.trim(),
                email.trim(),
                phone || "",
                address || ""
            ]
        );

        return Response.json({
            success: true,
            message: "Customer added successfully!",
            customerId: result.insertId
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Customer add failed. Email may already exist."
        }, { status: 500 });
    }
}


// PUT: Customer update karna
export async function PUT(request) {
    try {
        const body = await request.json();

        const { id, name, email, phone, address, status } = body;

        if (!id) {
            return Response.json({
                success: false,
                message: "Customer ID is required."
            }, { status: 400 });
        }

        await pool.query(
            `UPDATE customers
             SET name = ?, email = ?, phone = ?,
                 address = ?, status = ?
             WHERE id = ?`,
            [
                name,
                email,
                phone || "",
                address || "",
                status || "Active",
                id
            ]
        );

        return Response.json({
            success: true,
            message: "Customer updated successfully!"
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Customer update failed."
        }, { status: 500 });
    }
}


// DELETE: Customer delete karna
export async function DELETE(request) {
    try {
        const { id } = await request.json();

        if (!id) {
            return Response.json({
                success: false,
                message: "Customer ID is required."
            }, { status: 400 });
        }

        await pool.query(
            "DELETE FROM customers WHERE id = ?",
            [id]
        );

        return Response.json({
            success: true,
            message: "Customer deleted successfully!"
        });

    } catch (error) {
        console.error(error);

        return Response.json({
            success: false,
            message: "Customer delete failed."
        }, { status: 500 });
    }
}