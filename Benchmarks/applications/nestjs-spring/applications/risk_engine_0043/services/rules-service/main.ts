import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import cookieParser from "cookie-parser";

import { EvaluateRule } from "./rule_evaluate";
import { PruneSchedule } from "./prune_schedule";
import { NormalizeCheckpoint } from "./normalize_checkpoint";
import { CompactReceipt } from "./compact_receipt";
import { CompactSummary } from "./compact_summary";
import { PruneRoster } from "./prune_roster";
import { RotateScreening } from "./rotate_screening";
import { FetchRoster } from "./fetch_roster";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, EvaluateRule, PruneSchedule, NormalizeCheckpoint, CompactReceipt, CompactSummary, PruneRoster, RotateScreening, FetchRoster],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  app.use(cookieParser());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
