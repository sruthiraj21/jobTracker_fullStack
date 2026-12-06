import express from "express";

import {
    getApplications,
    getApplicationById,
    createApplication,
    updateApplication,
    deleteApplication,
    addNote,
    getApplicationStats
} from "../controllers/applicationControllers.js";

import protect from "../middleware/protect.js";

const router = express.Router();

router.use(protect);

router.get("/stats", getApplicationStats);

router.get("/", getApplications);

router.get("/:id", getApplicationById);

router.post("/", createApplication);

router.post("/:id/notes", addNote);

router.patch("/:id", updateApplication);

router.delete("/:id", deleteApplication);

export default router;