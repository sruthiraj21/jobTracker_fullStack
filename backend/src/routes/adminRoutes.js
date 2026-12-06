import express from "express";

import protect from "../middleware/protect.js";
import authorize from "../middleware/authorize.js";

import { getAdminStats } from "../controllers/adminControllers.js";

const router = express.Router();

router.get(
    "/stats",
    protect,
    authorize("admin"),
    getAdminStats
);

export default router;