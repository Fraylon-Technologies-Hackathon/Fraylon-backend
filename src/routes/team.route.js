import express from "express";
import authMiddleware from "../middleware/auth.middleware.js";
import {
    createTeam,
    getMyTeam,
    joinTeam,
    leaveTeam,
    removeMember,
    deleteTeam
} from "../controllers/team.controller.js";

const router = express.Router();

/**
 * @swagger
 * /team/create:
 *   post:
 *     summary: Create a new team
 *     tags: [Team]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *     responses:
 *       201:
 *         description: Team created successfully
 *       400:
 *         description: Already in a team
 */
router.post("/create", authMiddleware, createTeam);

/**
 * @swagger
 * /team/my-team:
 *   get:
 *     summary: Get current user's team
 *     tags: [Team]
 *     responses:
 *       200:
 *         description: Returns team details
 *       404:
 *         description: Not in a team
 */
router.get("/my-team", authMiddleware, getMyTeam);

/**
 * @swagger
 * /team/join:
 *   post:
 *     summary: Join a team using invite code
 *     tags: [Team]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [inviteCode]
 *             properties:
 *               inviteCode:
 *                 type: string
 *     responses:
 *       200:
 *         description: Joined team successfully
 *       400:
 *         description: Already in a team or team is full
 *       404:
 *         description: Invalid invite code
 */
router.post("/join", authMiddleware, joinTeam);

/**
 * @swagger
 * /team/leave:
 *   post:
 *     summary: Leave current team
 *     tags: [Team]
 *     responses:
 *       200:
 *         description: Left team successfully
 *       400:
 *         description: Not in a team or leader cannot leave
 */
router.post("/leave", authMiddleware, leaveTeam);

/**
 * @swagger
 * /team/remove/{memberId}:
 *   delete:
 *     summary: Remove a member from team (leader only)
 *     tags: [Team]
 *     parameters:
 *       - in: path
 *         name: memberId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Member removed successfully
 *       403:
 *         description: Only leader can remove members
 *       404:
 *         description: Member not found in team
 */
router.delete("/remove/:memberId", authMiddleware, removeMember);

/**
 * @swagger
 * /team/delete:
 *   delete:
 *     summary: Delete the team (leader only)
 *     tags: [Team]
 *     responses:
 *       200:
 *         description: Team deleted successfully
 *       403:
 *         description: Only leader can delete the team
 */
router.delete("/delete", authMiddleware, deleteTeam);

export default router;