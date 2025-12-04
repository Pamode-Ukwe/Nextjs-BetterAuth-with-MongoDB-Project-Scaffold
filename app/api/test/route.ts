import clientPromise from "@/lib/mongodb";

export async function GET() {
  const client = await clientPromise;
  const db = client.db("testdb");
  const result = await db.collection("test").insertOne({ ok: true });
  return Response.json({ connected: true, id: result.insertedId });
}

// CREATE DATABASE AND COLLECTION EXAMPLE
// async function createDatabase() {
//   const client = await clientPromise;

// This will create a database named "myDatabase"
//   const db = client.db("myDatabase");

// This will create a collection named "users" in that database
//   const result = await db.collection("users").insertOne({
//      name: "Pamode",
//      email: "pamode@example.com",
//      password: "securepassword",
//   });

// ACCESS YOUR DATABASE AND COLLECTION
// const client = await clientPromise;
// const db = client.db("myDatabase"); // reference your database
// const usersCollection = db.collection("users"); // reference your collection

// CRUD FLOW
// CREATE: await usersCollection.insertOne({ name: "John", email: "john@example.com" });
// READ: const users = await usersCollection.find({}).toArray();
// UPDATE: await usersCollection.updateOne({ name: "John" }, { $set: { email: "newJohnMail@example.com" } });
// DELETE: await usersCollection.deleteOne({ name: "John" });

// POST EXAMPLE
// export async function POST(req: Request) {
//   const client = await clientPromise;
//   const db = client.db("myDatabase");
//   const body = await req.json();

//   const result = await db.collection("users").insertOne(body);
//   return Response.json({ success: true, id: result.insertedId });
// }
