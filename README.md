# Observability Node & NestJS Sample

This repository provides a concrete example of distributed tracing and log aggregation using **OpenTelemetry (OTel)**, **Tempo**, **Loki**, and **Grafana** with **Node.js (Express)** and **NestJS**.

## Architecture Setup

- **Express API (Port 3000):** Represents a frontend/gateway service.
- **NestJS API (Port 3002):** Represents a backend microservice.
- **OTel Collector (Port 4317/4318):** Receives OpenTelemetry data from both APIs and routes it to Tempo and Loki.
- **Tempo (Port 3200):** Stores distributed traces.
- **Loki (Port 3100):** Stores structured logs.
- **Grafana (Port 3001):** Visualizes the traces and logs, allowing seamless correlation.

## How to Run

1. **Start the Infrastructure**
   Launch the backend observability stack (Grafana, Tempo, Loki, Collector):

   ```bash
   docker-compose up -d
   ```

2. **Start the NestJS API**
   In a new terminal, run:

   ```bash
   cd services/nestjs-api
   npm install
   npm run start:dev
   ```

3. **Start the Express API**
   In another terminal, run:

   ```bash
   cd services/express-api
   npm install
   npm start
   ```

4. **Generate Traffic**
   Hit the Express API to trigger a distributed trace across both services:

   ```bash
   curl http://localhost:3000/hello
   ```

5. **Visualize in Grafana**
   - Open [http://localhost:3001](http://localhost:3001) in your browser.
   - Go to **Explore** (compass icon on the left).
   - Select **Loki** as your data source.
   - Run a query like `{service_name="express-api"}` or `{service_name="nestjs-api"}`.
   - Expand a log line to see its details. You will see a `traceID` field.
   - Click the `traceID` link to instantly transition into **Tempo** and view the full distributed request lifecycle.
