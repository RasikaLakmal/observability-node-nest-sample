import { NodeSDK } from "@opentelemetry/sdk-node";
import { Resource } from "@opentelemetry/resources";
import {
  ATTR_SERVICE_NAME,
  ATTR_SERVICE_VERSION,
} from "@opentelemetry/semantic-conventions";
import { OTLPTraceExporter as OTLPHttpExporter } from "@opentelemetry/exporter-trace-otlp-http";
// import { OTLPTraceExporter as OTLPGrpcExporter } from "@opentelemetry/exporter-trace-otlp-grpc";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { NestInstrumentation } from "@opentelemetry/instrumentation-nestjs-core";

// --- OTLP HTTP EXPORTER (Port 4318) ---
// HTTP is often highly reliable out-of-the-box and traverses proxies/load-balancers easily.
const traceExporter = new OTLPHttpExporter({
  url:
    process.env.OTEL_EXPORTER_OTLP_ENDPOINT ||
    "http://localhost:4318/v1/traces",
});

// --- OTLP gRPC EXPORTER (Port 4317) ---
// gRPC is highly performant with lower overhead due to HTTP/2 multiplexing and binary Protobufs.
// It is the standard for OpenTelemetry, but sometimes requires specific proxy configs.
// To use gRPC, comment out the HTTP exporter above and uncomment this one:
// const traceExporter = new OTLPGrpcExporter({
//   url: process.env.OTEL_EXPORTER_OTLP_ENDPOINT || "http://localhost:4317",
// });

const sdk = new NodeSDK({
  resource: new Resource({
    [ATTR_SERVICE_NAME]: "nestjs-api",
    [ATTR_SERVICE_VERSION]: "1.0.0",
  }),
  traceExporter,
  instrumentations: [
    // Auto-instruments HTTP, Winston, Pino, etc.
    getNodeAutoInstrumentations(),
    // Specific NestJS instrumentation
    new NestInstrumentation(),
  ],
});

sdk.start();

process.on("SIGTERM", () => {
  sdk
    .shutdown()
    .then(() => console.log("Tracing terminated"))
    .catch((error) => console.log("Error terminating tracing", error))
    .finally(() => process.exit(0));
});
