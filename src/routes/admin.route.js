import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";
import {
    getAllRegistrations,
    getAllSubmissions,
    getParticipantById,
    exportParticipantsCSV
} from "../controllers/admin.controller.js";

const router = express.Router();

// All admin routes require both auth + admin role
router.use(authMiddleware, adminMiddleware);
 
/**
 * @swagger
 * /admin/registrations:
 *   get:
 *     summary: Get all registered participants (paginated)
 *     tags: [Admin]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Results per page (default 20)
 *     responses:
 *       200:
 *         description: List of participants
 *       403:
 *         description: Access denied
 */
router.get("/registrations", getAllRegistrations);
 
/**
 * @swagger
 * /admin/registrations/{participantId}:
 *   get:
 *     summary: Get a single participant by ID
 *     tags: [Admin]
 *     parameters:
 *       - in: path
 *         name: participantId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Participant details
 *       404:
 *         description: Participant not found
 */
router.get("/registrations/:participantId", getParticipantById);
 
/**
 * @swagger
 * /admin/submissions:
 *   get:
 *     summary: Get all submissions (paginated)
 *     tags: [Admin]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *         description: Page number (default 1)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         description: Results per page (default 20)
 *     responses:
 *       200:
 *         description: List of submissions
 *       403:
 *         description: Access denied
 */
router.get("/submissions", getAllSubmissions);
 
/**
 * @swagger
 * /admin/export/participants:
 *   get:
 *     summary: Export all participants as CSV file
 *     tags: [Admin]
 *     responses:
 *       200:
 *         description: CSV file download
 *       403:
 *         description: Access denied
 */
router.get("/export/participants", exportParticipantsCSV);
 
export default router;
 