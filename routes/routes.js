import express from "express"
import { createDsa, getDsa } from "../controller/dsa_function.js"
const router = express.Router()
// router.route("/user/getDsa").get(getDsa)
// router.get("/user/getDsa/:id", getDsa);
router.get("/user/getDsa/:id", (req, res, next) => {
    next();
}, getDsa);
router.route("/user/createDsa").post(createDsa)
export default router;