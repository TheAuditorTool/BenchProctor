import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";
import multer from "multer";

import { ApplyPromo } from "./promo_apply";
import { RotateIndex } from "./rotate_index";
import { MergeConfig } from "./merge_config";
import { SummarizeSchedule } from "./summarize_schedule";
import { AuditRecord } from "./audit_record";
import { RenderManifest } from "./render_manifest";
import { PrunePromotion } from "./prune_promotion";
import { AuditSummary } from "./audit_summary";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, ApplyPromo, RotateIndex, MergeConfig, SummarizeSchedule, AuditRecord, RenderManifest, PrunePromotion, AuditSummary],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: true }));
  app.use(multer().any());
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
