// import { clerkClient } from "@clerk/express";


// //middleware to check userId and haspremiumPlan
// export const auth = async (req, res, next) =>{
    
//     try {
//         const {userId, hash} = await req.auth();
//         const haspremiumPlan = await hash({plan: 'premium'});

//         const user = await clerkClient.users.getUser(userId);

// if(!haspremiumPlan && user.privateMetadata.free_usage){
// req.free_usage = user.privateMetadata.free_usage
// }else{
//     await clerkClient.users.updateUserMetadata(userId, {
//         privateMetadata:{
//             free_usage:0
//         }
//     })
//     req.free_usage = 0;
// }
// req.plan = haspremiumPlan ? 'premium' : 'free';
// next()

//     } catch (error) {
//         res.json({ success: false, message: error.message})
        
//     }
// }
// import { clerkClient } from "@clerk/express";

// export const auth = async (req, res, next) => {
//     try {
//         const { userId } = req.auth;  // ✅ Clerk injects auth info here
//         if (!userId) {
//             return res.status(401).json({ success: false, message: "User not signed in" });
//         }

//         // Fetch user from Clerk
//         const user = await clerkClient.users.getUser(userId);

//         // Check if premium plan exists in privateMetadata
//         const haspremiumPlan = user.privateMetadata?.plan === 'premium';

//         if (!haspremiumPlan && user.privateMetadata?.free_usage) {
//             req.free_usage = user.privateMetadata.free_usage;
//         } else {
//             await clerkClient.users.updateUserMetadata(userId, {
//                 privateMetadata: {
//                     free_usage: 0
//                 }
//             });
//             req.free_usage = 0;
//         }

//         req.plan = haspremiumPlan ? 'premium' : 'free';
//         next();

//     } catch (error) {
//         res.json({ success: false, message: error.message });
//     }
// };

import { clerkClient } from "@clerk/express";

export const auth = async (req, res, next) => {
    try {
        // ✅ Call req.auth() and await it
        const { userId } = await req.auth();

        if (!userId) {
            return res.status(401).json({ success: false, message: "User not signed in" });
        }

        // Fetch user from Clerk
        const user = await clerkClient.users.getUser(userId);

        // Check if premium plan exists in privateMetadata
        const haspremiumPlan = user.privateMetadata?.plan === 'premium';

        if (!haspremiumPlan && user.privateMetadata?.free_usage) {
            req.free_usage = user.privateMetadata.free_usage;
        } else {
            await clerkClient.users.updateUserMetadata(userId, {
                privateMetadata: {
                    free_usage: 0
                }
            });
            req.free_usage = 0;
        }

        req.plan = haspremiumPlan ? 'premium' : 'free';
        next();

    } catch (error) {
        res.json({ success: false, message: error.message });
    }
};

