import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RegisterPartner } from "./partner_register";
import { NormalizeMapping } from "./normalize_mapping";
import { ValidateThreshold } from "./validate_threshold";
import { ValidateDigest } from "./validate_digest";
import { AnnotatePolicy } from "./annotate_policy";
import { LoadSchedule } from "./load_schedule";
import { ValidateSummary } from "./validate_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RegisterPartner, NormalizeMapping, ValidateThreshold, ValidateDigest, AnnotatePolicy, LoadSchedule, ValidateSummary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
