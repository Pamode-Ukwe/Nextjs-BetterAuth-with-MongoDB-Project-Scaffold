import clientPromise from "@/lib/mongodb";

export async function addUser(data: any) {
  const client = await clientPromise;
  const db = client.db("myDatabase");

  const result = await db.collection("users").insertOne(data);

  return result;
}

// const client = await clientPromise;
// const db = client.db("myDatabase");

// const users = await db.collection("users").find({}).toArray();
// To fetch all users
