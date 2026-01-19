import { Router } from "express";
import {
  createEmail,
  listEmails,
  updateEmail,
  deleteEmail
} from "./controllers/emailController";

const router = Router();

router.post("/emails", createEmail);
router.get("/emails", listEmails);
router.put("/emails/:id", updateEmail);
router.delete("/emails/:id", deleteEmail);

export default router;
