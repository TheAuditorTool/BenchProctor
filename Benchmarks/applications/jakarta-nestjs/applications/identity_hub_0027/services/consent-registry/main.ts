import { Controller, Get, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import session from "express-session";

import { RecordConsent } from "./consent_record";
import { ExportSession } from "./export_session";
import { ReconcileDigest } from "./reconcile_digest";
import { PruneWindow } from "./prune_window";
import { MergeSchedule } from "./merge_schedule";
import { FetchManifest } from "./fetch_manifest";
import { SummarizeSession } from "./summarize_session";
import { AnnotateSession } from "./annotate_session";

@Controller("health")
class HealthController {
  @Get()
  check(): { status: string } {
    return { status: "ok" };
  }
}

@Module({
  controllers: [HealthController, RecordConsent, ExportSession, ReconcileDigest, PruneWindow, MergeSchedule, FetchManifest, SummarizeSession, AnnotateSession],
})
class AppModule {}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  app.use(session({ secret: process.env.SESSION_SECRET as string, resave: false, saveUninitialized: false, cookie: { secure: true, sameSite: "lax" } }));
  await app.listen(3000, "0.0.0.0");
}

bootstrap();
