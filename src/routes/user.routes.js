import { Router } from "express";
import { createUser, getUser } from "../controllers/user.controller.js";

const router = Router()

router.route("/create").post(createUser)
router.route("/get-user").get(getUser)
// router.route("delete/:id").patch()
// router.route("update/:userId").patch()

export default router;