import { Queue } from "bullmq";
import IORedis from "ioredis";

const connection = new IORedis({
    maxRetriesPerRequest: null
});

const deadLetterQueue = new Queue("emailDLQ", {
    connection
});

export default deadLetterQueue;