const express = require("express");
const studentRouter = express.Router();
const {
    isAuthenticated,
    isAdmin,
} = require("../../middleware/auth.middleware");
const userRouter = require("./user.routes");

// Private Routes For Admin - For Hotel
studentRouter.use(isAuthenticated, isAdmin);

studentRouter.use("/students", userRouter);

studentRouter.use("/batch", pageRouter);

studentRouter.use("/attendance", supportrouter);

studentRouter.get('/newsletters', async(req, res)=>{
    try {
        const emails = await NewsletterModel.find({});
        return res.status(200).json(emails)
    } catch (error) {
       return  res.status(500).json({
            message:"Error wile fetching  emails"
        })
    }
})

module.exports = studentRouter;
