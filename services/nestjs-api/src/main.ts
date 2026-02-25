import "./instrumentation";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // Optional: setup winston logger as the default nestjs logger
  // app.useLogger(app.get(WINSTON_MODULE_NEST_PROVIDER));

  await app.listen(3002);
  console.log("NestJS API is running on port 3002");
}
bootstrap();
