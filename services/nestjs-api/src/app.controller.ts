import { Controller, Get, Inject } from "@nestjs/common";
import { AppService } from "./app.service";
import { WINSTON_MODULE_PROVIDER } from "nest-winston";
import { Logger } from "winston";

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  @Get("/hello-nest")
  getHello(): string {
    this.logger.info("Received request on /hello-nest", {
      endpoint: "/hello-nest",
    });
    return this.appService.getHello();
  }
}
