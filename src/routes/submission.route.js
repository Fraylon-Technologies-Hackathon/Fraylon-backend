import express from "express";
import {
    createSubmission,
    getAllSubmissions,
    getSubmissionById,
    updateSubmission,
    deleteSubmission
} from "../controllers/submission.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";

const router = express.Router();

/**
 * @swagger
 * /submissions:
 *   post:
 *     summary: Create a new submission
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Submission created successfully
 */
router.post("/", authMiddleware, createSubmission);

/**
 * @swagger
 * /submissions:
 *   get:
 *     summary: Get all submissions
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of submissions
 */
router.get("/", authMiddleware, getAllSubmissions);

/**
 * @swagger
 * /submissions/{id}:
 *   get:
 *     summary: Get submission by ID
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Submission details
 *       404:
 *         description: Submission not found
 */
router.get("/:id", authMiddleware, getSubmissionById);

/**
 * @swagger
 * /submissions/{id}:
 *   put:
 *     summary: Update submission
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Submission updated
 */
router.put("/:id", authMiddleware, updateSubmission);

/**
 * @swagger
 * /submissions/{id}:
 *   delete:
 *     summary: Delete submission
 *     tags: [Submissions]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Submission deleted
 */
router.delete("/:id", authMiddleware, deleteSubmission);

export default router;