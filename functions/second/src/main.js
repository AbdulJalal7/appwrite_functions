import { Client, Databases, ID } from 'node-appwrite';

export default async ({ req, res, log, error }) => {

  // console.log("Function triggered with payload:", req);
  // Parse the event payload
   if (!req.body) {
    log("No body received");
    return res.json({ message: "No event data" });
  }

  const user = typeof req.body === "string" ? JSON.parse(req.body) : req.body;

  // console.log("Received event for user:", user);
  // Initialize Appwrite SDK
  log("Initializing Appwrite client... : ",process.env.my_var);
  const client = new Client()
    .setEndpoint(process.env.my_var)
    .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID);

  const databases = new Databases(client);

  try {
    await databases.createDocument(
      "6992ce540025a687a83e",      // Database ID
      "users",             // Collection ID
      ID.unique(),
      {
        user_id: user.$id,
        name: user.name,
        email: user.email,
      }
    );

    return res.json({ success: true });

  } catch (err) {
    error("Database error: " + err.message);
    return res.json({ success: false });
  }
};
