import { Worker } from "bullmq";
import { connection, QUEUE_NAME } from "./config/queue-conection";

export const worker = new Worker(QUEUE_NAME, async (job) => {

}, 
{
    connection: connection
});