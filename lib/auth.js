import { SignJWT, jwtVerify } from "jose";

const secretKey = process.env.AUTH_SECRET;

if (!secretKey) {
    throw new Error("AUTH_SECRET is missing in .env.local");
}

const secret = new TextEncoder().encode(secretKey);

// Login token create karna
export async function createSessionToken(customer) {
    return await new SignJWT({
        customerId: customer.id,
        email: customer.email,
    })
        .setProtectedHeader({ alg: "HS256" })
        .setIssuedAt()
        .setExpirationTime("7d")
        .sign(secret);
}

// Login token verify karna
export async function verifySessionToken(token) {
    try {
        const { payload } = await jwtVerify(token, secret);
        return payload;
    } catch (error) {
        return null;
    }
}