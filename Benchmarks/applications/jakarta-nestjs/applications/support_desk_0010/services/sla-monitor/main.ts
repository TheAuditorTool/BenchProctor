import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { CheckSla } from "./sla_check";
import { EnrichMacro } from "./enrich_macro";
import { VerifyConfig } from "./verify_config";
import { ValidateThreshold } from "./validate_threshold";
import { SummarizeEscalation } from "./summarize_escalation";
import { FetchSummary } from "./fetch_summary";
import { SummarizeReceipt } from "./summarize_receipt";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, CheckSla, EnrichMacro, VerifyConfig, ValidateThreshold, SummarizeEscalation, FetchSummary, SummarizeReceipt],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
