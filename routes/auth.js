import { Router } from "express";
import { loginUser, registerUser } from "../controllers/auth.js";

const router = Router();

router.post("/registerUser", registerUser);
router.post("/logInUser", loginUser);

export default router;
