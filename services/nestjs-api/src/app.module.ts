import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { WinstonModule } from "nest-winston";
import * as winston from "winston";
const LokiTransport = require("winston-loki");

@Module({
  imports: [
    WinstonModule.forRoot({
      level: "info",
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
      transports: [
        new winston.transports.Console(),
        // Winston auto-instrumentation injects trace_id and span_id
        // which Loki transport will seamlessly forward to Grafana Loki!
        new LokiTransport({
          host: process.env.LOKI_URL || "http://localhost:3100",
          labels: { service_name: "nestjs-api" },
          json: true,
          replaceTimestamp: true,
        }),
      ],
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
