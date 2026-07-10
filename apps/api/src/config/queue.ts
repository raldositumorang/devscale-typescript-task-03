import { Queue } from "bullmq";
import { connection, QUEUE_NAME } from "./queue-conection";

export const researchQueue = new Queue(QUEUE_NAME, {
    connection: connection,
});