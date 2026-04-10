import express from "express"
import { createDsa, deleteQuestion, getDsa, updateDsa } from "../controller/dsa_function.js"
const router = express.Router()
// router.route("/user/getDsa").get(getDsa)
// router.get("/user/getDsa/:id", getDsa);
router.get("/user/Dsa/:id", (req, res, next) => {
    next();
}, getDsa);
router.route("/user/Dsa").post(createDsa)
// router.route("/user/updateDsa").put(updateDsa) this is not the professional way
router.route("/user/Dsa/:id").put(updateDsa)
router.route("/user/Dsa/:id").delete(deleteQuestion)
export default router;