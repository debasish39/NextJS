import { NextResponse } from "next/server";

let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

/* -------------------- READ (GET) -------------------- */
export async function GET(req) {
  console.log("METHOD:", req.method);
  console.log("URL:", req.url);

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  // GET by ID
  if (id) {
    const user = users.find((u) => u.id === Number(id));
    return user
      ? NextResponse.json(user)
      : NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  // GET all
  return NextResponse.json({message:"User are retrieved... ", users},{status:201});
}

/* -------------------- CREATE (POST) -------------------- */
export async function POST(req) {
  console.log("METHOD:", req.method);

  const body = await req.json();
  const newUser = {
    id: Date.now(),
    name: body.name,
  };

  users.push(newUser);

  return NextResponse.json(
    { message: "User created", user: newUser },
    { status: 201 }
  );
}

/* -------------------- UPDATE (PUT) -------------------- */
export async function PUT(req) {
  console.log("METHOD:", req.method);

  const body = await req.json();
  const userIndex = users.findIndex((u) => u.id === body.id);

  if (userIndex === -1) {
    return NextResponse.json({ message: "User not found" }, { status: 404 });
  }

  users[userIndex].name = body.name;

  return NextResponse.json({
    message: "User updated",
    user: users[userIndex],
  });
}

/* -------------------- DELETE (DELETE) -------------------- */
export async function DELETE(req) {
  console.log("METHOD:", req.method);

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  users = users.filter((u) => u.id !== Number(id));

  return NextResponse.json({
    message: `User with id ${id} deleted`,
  });
}
