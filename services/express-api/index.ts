import express from "express";
import winston from "winston";
const LokiTransport = require("winston-loki");
import axios from "axios";

const app = express();
const port = process.env.PORT || 3000;

// Set up Winston with Loki transport
// The Winston auto-instrumentation will automatically inject trace_id and span_id into these logs!
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
  ),
  transports: [
    new winston.transports.Console(),
    new LokiTransport({
      host: process.env.LOKI_URL || "http://localhost:3100",
      labels: { service_name: "express-api" },
      json: true,
      batching: false,
      replaceTimestamp: true,
      onConnectionError: (err: any) => console.error("Loki Error:", err),
    }),
  ],
});

app.get("/hello", async (req, res) => {
  logger.info("Received request on express-api /hello endpoint");

  try {
    // Make a request to the NestJS API to demonstrate distributed tracing
    const nestUrl = process.env.NEST_API_URL || "http://localhost:3002";
    const response = await axios.get(`${nestUrl}/hello-nest`);

    logger.info("Successfully called nestjs-api", { status: response.status });

    res.json({
      message: "Hello from Express!",
      nestData: response.data,
    });
  } catch (error: any) {
    logger.error("Failed to call nestjs-api", { error: error.message });
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.listen(port, () => {
  console.log(`Express API listening on port ${port}`);
});
