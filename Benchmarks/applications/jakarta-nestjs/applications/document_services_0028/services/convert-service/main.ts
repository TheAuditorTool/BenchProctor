import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RunConversion } from "./convert_job";
import { FormatSummary } from "./format_summary";
import { CompactSignature } from "./compact_signature";
import { ValidateSchedule } from "./validate_schedule";
import { VerifySchedule } from "./verify_schedule";
import { FormatIndex } from "./format_index";
import { CompactPolicy } from "./compact_policy";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RunConversion, FormatSummary, CompactSignature, ValidateSchedule, VerifySchedule, FormatIndex, CompactPolicy],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
