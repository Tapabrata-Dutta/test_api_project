import express, { application } from "express"
import { createDsa, deleteQuestion, getDsa, updateDsa } from "../controller/dsa_function.js"
import { addApplication, deleteApplication, getApplication, updateApplication } from "../controller/applicationFunctions.js";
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
router.route("/user/application").post(addApplication)
router.route("/user/application/:id").get(getApplication)
router.route("/user/application/:id").put(updateApplication)
router.route("/user/application/:id").delete(deleteApplication)
export default router;