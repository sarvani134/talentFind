import { Inngest } from "inngest";
import User from "../models/User.js";
import { connectDB } from "./db.js";
import { deleteStreamUser, upsertUser } from "./stream.js";

export const inngest = new Inngest({
  id: "my-app",
    isDev: false,

});
// 


// CREATE / SYNC USER
export const syncUser = inngest.createFunction(
    {
        id: "sync-user",
        triggers: {
            event: "clerk/user.created"
        }
    },

    async ({ event }) => {
        try {
            console.log("========== SYNC USER STARTED ==========");

            await connectDB();

            const {
                id,
                email_addresses,
                first_name,
                last_name,
                image_url
            } = event.data;

            if (!id) {
                throw new Error("Clerk user ID is missing");
            }

            const email = email_addresses?.[0]?.email_address;

            if (!email) {
                throw new Error("User email is missing");
            }

            const savedUser = await User.findOneAndUpdate(
                { clerkId: id },
                {
                    clerkId: id,
                    email,
                    username: `${first_name || ""} ${last_name || ""}`.trim(),
                    profileImage: image_url
                },
                {
                    upsert: true,
                    new: true,
                    runValidators: true
                }
            );

            console.log("USER SAVED SUCCESSFULLY:", savedUser);
                await upsertUser({
                    id:savedUser.clerkId.toString(),
                    name:savedUser.username,
                    image:savedUser.profileImage
                })
            return {
                success: true,
                clerkId: id
            };

        } catch (error) {
            console.error("SYNC USER FAILED:", error);
            throw error;
        }
    }
);

// DELETE USER
export const deleteUser = inngest.createFunction(
    {
        id: "delete-user",
        triggers: {
            event: "clerk/user.deleted"
        }
    },

    async ({ event }) => {
        await connectDB();

        const { id } = event.data;

        const result = await User.deleteOne({
            clerkId: id
        });

        console.log("User deletion result:", result);
        await deleteStreamUser(id.toString())

        return { success: true };
    }
);
