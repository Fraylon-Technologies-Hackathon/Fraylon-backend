import dotenv from "dotenv";
dotenv.config();

import { Worker, Queue } from "bullmq";
import IORedis from "ioredis";
import { sendRegistrationEmail } from "../services/email.service.js";

const connection = new IORedis({
    maxRetriesPerRequest: null
});

const deadLetterQueue = new Queue("emailDLQ", { connection });

const emailWorker = new Worker(
    "emailQueue",
    async (job) => {
        const { email, name } = job.data;

        console.log(`Processing email job: ${job.id}`);

        await sendRegistrationEmail(email, name);

        console.log(`Email sent successfully to ${email}`);
    },
    {
        connection,
        attempts: 3, // Retry 3 times
        backoff: {
            type: "exponential",
            delay: 2000 // 2 sec → 4 sec → 8 sec
        }
    }
);


// SUCCESS EVENT
emailWorker.on("completed", (job) => {
    console.log(`🎉 Job completed: ${job.id}`);
});


// FAILURE EVENT
emailWorker.on("failed", async (job, err) => {
    console.error(`Job failed: ${job.id}`, err.message);

    // After max retries → send to DLQ
    if (job.attemptsMade >= 3) {
        console.log(` Moving job ${job.id} to Dead Letter Queue`);

        await deadLetterQueue.add("failedEmail", job.data);
    }
});


// ERROR EVENT
emailWorker.on("error", (err) => {
    console.error("Worker error:", err);
});

console.log("Email worker started...");