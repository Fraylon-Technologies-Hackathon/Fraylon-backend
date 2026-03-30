import dotenv from "dotenv";
dotenv.config();

import { Worker } from "bullmq";
import IORedis from "ioredis";
import { sendRegistrationEmail } from "../services/email.service.js";
import deadLetterQueue from "../queues/dlq.queue.js";

const connection = new IORedis({
    maxRetriesPerRequest: null
});

const emailWorker = new Worker(
    "emailQueue",
    async (job) => {
        const { email, name } = job.data;

        console.log(`📩 Processing job ${job.id}`);

        await sendRegistrationEmail(email, name);
    },
    {
        connection
    }
);

// Success
emailWorker.on("completed", (job) => {
    console.log(`✅ Job completed: ${job.id}`);
});

//failed
emailWorker.on("failed", async (job, err) => {
    console.log(` Job failed: ${job.id}`);

    if (job.attemptsMade >= job.opts.attempts) {
        console.log(` Moving job ${job.id} to DLQ`);

        await deadLetterQueue.add("failedEmail", {
            ...job.data,
            error: err.message
        });
    }
});

console.log("🚀 Email worker running...");