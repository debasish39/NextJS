// app/api/products/[id]/route.js
import { NextResponse } from "next/server";

export async function GET(req, context) {
  const { id } = await context.params;   // ✅ unwrap the Promise
console.log("Context:", context);
  console.log("Product ID:", id);

  return NextResponse.json({
    message: "Product fetched successfully",
    id,
  });
}
