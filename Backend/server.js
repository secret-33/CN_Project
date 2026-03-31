import express from "express";
import cors from "cors";
import { measureLatency, measureThroughput } from "./network.js";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/test", async (req, res) => {
    const { host, port } = req.body;

    const latency = await measureLatency(host, port);
    const throughput = await measureThroughput(host, port);

    res.json({ latency, throughput });
});

app.post("/upload", (req, res) => {
    res.json({ success: true });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});