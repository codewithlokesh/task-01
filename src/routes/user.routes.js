import { Router } from "express";
import { createUser, getUser } from "../controllers/user.controller.js";
import upload from "../middlewares/multer.middleware.js";

const router = Router()

router.route("/create").post( upload.none(), createUser)
router.route("/get-user").get(getUser)
// router.route("delete/:id").patch()
// router.route("update/:userId").patch()

export default router;